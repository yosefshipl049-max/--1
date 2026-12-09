import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Container,
  FormControlLabel,
  FormHelperText,
  InputAdornment,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FaArrowLeft, FaCheckCircle, FaInfoCircle } from "react-icons/fa";

import { supabase } from "../connect/supabase";

const packages = [
  "باقة الانطلاقة — ٣٩٩ ريال",
  "باقة الأعمال — ٨٩٩ ريال",
  "باقة الاحتراف — ١٬٦٩٩ ريال",
  "متجر بدون بوابة دفع — ١٬٠٠٠ ريال",
  "متجر على منصة سلة — ١٬٥٠٠ ريال",
  "متجر خاص مع بوابة دفع — ٣٬٥٠٠ ريال",
];

const schedules = ["فوراً", "خلال أسبوع", "مجرد استفسار"];

const contactMethods = ["واتساب", "اتصال هاتفي"];

const fieldOrder = [
  "name",
  "phone",
  "business_type",
  "package",
  "preferred_date",
  "contact_method",
  "consent",
] as const;

const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "الاسم لازم يكون 3 أحرف على الأقل")
    .max(60, "الاسم طويل جدًا")
    .regex(/^[\u0600-\u06FFa-zA-Z\s.'-]+$/, "الاسم لازم يحتوي على حروف فقط"),

  phone: z.string().regex(/^5\d{8}$/, "اكتب رقم جوال سعودي صحيح يبدأ بـ 5"),

  business_type: z
    .string()
    .trim()
    .min(2, "اكتب نوع النشاط التجاري")
    .max(80, "نوع النشاط طويل جدًا"),

  package: z
    .string()
    .min(1, "اختار الباقة المناسبة")
    .refine((value) => packages.includes(value), "الباقة غير صحيحة"),

  preferred_date: z
    .string()
    .min(1, "اختار موعد التنفيذ")
    .refine((value) => schedules.includes(value), "الموعد غير صحيح"),

  contact_method: z
    .string()
    .min(1, "اختار وسيلة التواصل")
    .refine(
      (value) => contactMethods.includes(value),
      "وسيلة التواصل غير صحيحة",
    ),

  consent: z.boolean().refine((value) => value === true, {
    message: "يجب الموافقة على التواصل لإرسال الطلب",
  }),
});

type LeadFormValues = z.infer<typeof leadSchema>;

type FieldName = (typeof fieldOrder)[number];

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#fff",

    "&.Mui-focused fieldset": {
      borderColor: "#4C107A",
    },
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#4C107A",
  },
};

export default function LeadForm() {
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [activeError, setActiveError] = useState<FieldName | null>(null);

  const [showValidation, setShowValidation] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),

    mode: "onSubmit",

    reValidateMode: "onChange",

    defaultValues: {
      name: "",
      phone: "",
      business_type: "",
      package: "",
      preferred_date: "",
      contact_method: "",
      consent: false,
    },
  });

  const phone = watch("phone");

  // التحقق من الحقول واحدًا تلو الآخر
  const validateOneByOne = async () => {
    setFeedback(null);
    setShowValidation(true);

    for (const field of fieldOrder) {
      const valid = await trigger(field);

      if (!valid) {
        setActiveError(field);
        return false;
      }
    }

    setActiveError(null);

    return true;
  };

  const showFieldError = (field: FieldName) =>
    showValidation && activeError === field && !!errors[field];

  const fieldMessage = (field: FieldName) =>
    showFieldError(field) ? errors[field]?.message : "";

  // حفظ الطلب وإرسال الإيميل
  const onSubmit = async (values: LeadFormValues) => {
    setFeedback(null);

    try {
      const leadData = {
        name: values.name,
        phone: `+966${values.phone}`,
        business_type: values.business_type,
        package: values.package,
        preferred_date: values.preferred_date,
        contact_method: values.contact_method,
        consent: values.consent,
      };

      // أولاً: حفظ الطلب في Supabase
      const { error: insertError } = await supabase
        .from("lead_requests")
        .insert(leadData);

      if (insertError) {
        console.error("Supabase error:", insertError);

        setFeedback({
          type: "error",
          message: "حصلت مشكلة أثناء حفظ الطلب. حاول مرة تانية.",
        });

        return;
      }

      // ثانياً: إرسال تفاصيل الطلب إلى البريد
      const { error: emailError } = await supabase.functions.invoke(
        "resend-email",
        {
          body: leadData,
        }
      );

      // إعادة ضبط النموذج بعد نجاح الحفظ
      reset();

      setActiveError(null);
      setShowValidation(false);

      if (emailError) {
        console.error("Email function error:", emailError);

        setFeedback({
          type: "success",
          message:
            "تم حفظ طلبك بنجاح، لكن تعذر إرسال إشعار البريد الإلكتروني. طلبك محفوظ لدينا.",
        });

        return;
      }

      setFeedback({
        type: "success",
        message: "تم إرسال طلبك بنجاح! شكرًا لثقتك في رواد الرقمية.",
      });
    } catch (error) {
      console.error("Submit error:", error);

      setFeedback({
        type: "error",
        message: "تعذر الاتصال بالخادم. حاول مرة تانية.",
      });
    }
  };

  const handleFormSubmit = async () => {
    const valid = await validateOneByOne();

    if (valid) {
      await handleSubmit(onSubmit)();
    }
  };

  return (
    <section
      id="lead-form"
      dir="rtl"
      className="bg-[#F5EEFA] py-20 sm:py-24"
    >
      <Container maxWidth="lg">
        <Box className="grid items-center gap-12 lg:grid-cols-2">

          {/* الجانب التعريفي */}
          <Box>
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#4C107A]/10 bg-white px-5 py-3 text-sm font-bold text-[#4C107A]"
            >
              <FaCheckCircle className="text-[#82B440]" />
              تنفيذ سريع واستلام خلال أيام عمل
            </div>

            <Typography
              data-aos="fade-up"
              data-aos-delay="200"
              component="h2"
              className="!text-3xl !font-black !leading-relaxed !text-[#21132B] sm:!text-4xl lg:!text-5xl"
            >
              احجز موقعك الآن
              <span className="block !text-[#4C107A]">وابدأ بنجاح</span>
            </Typography>

            <Typography
              data-aos="fade-up"
              data-aos-delay="300"
              className="!mt-6 !max-w-xl !text-base !leading-9 !text-gray-600"
            >
              أرسل بياناتك وسيتواصل معك مستشارنا لتأكيد التفاصيل والبدء مباشرة.
            </Typography>

            <div
              data-aos="zoom-in"
              data-aos-delay="400"
              className="mt-8 flex items-start gap-3 rounded-2xl border border-[#4C107A]/10 bg-white p-5"
            >
              <FaInfoCircle className="mt-1 shrink-0 text-xl text-[#4C107A]" />

              <p className="text-sm leading-8 text-gray-600">
                املأ البيانات المطلوبة واختر الباقة المناسبة لنشاطك، وسنراجع
                طلبك للتواصل معك وتوضيح التفاصيل.
              </p>
            </div>
          </Box>

          {/* النموذج */}
          <Paper
            data-aos="zoom-in"
            data-aos-delay="200"
            elevation={0}
            className="!rounded-3xl !border !border-[#4C107A]/10 !bg-white !p-5 sm:!p-8"
          >
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void handleFormSubmit();
              }}
              noValidate
            >
              <Typography
                data-aos="fade-up"
                data-aos-delay="250"
                component="h3"
                className="!mb-2 !text-2xl !font-black !text-[#21132B]"
              >
                بيانات طلبك
              </Typography>

              <Typography
                data-aos="fade-up"
                data-aos-delay="300"
                className="!mb-7 !text-sm !leading-7 !text-gray-500"
              >
                املأ النموذج وسنتواصل معك لمناقشة مشروعك.
              </Typography>

              <div className="grid gap-5">
                {/* الاسم */}
                <div data-aos="fade-up" data-aos-delay="100">
                  <TextField
                    {...register("name")}
                    label="الاسم الكريم"
                    placeholder="اكتب اسمك بالكامل"
                    fullWidth
                    size="medium"
                    error={showFieldError("name")}
                    helperText={fieldMessage("name")}
                    sx={inputStyles}
                  />
                </div>

                {/* رقم الجوال */}
                <div data-aos="fade-up" data-aos-delay="150">
                  <TextField
                    label="رقم الجوال"
                    placeholder="5xxxxxxxx"
                    fullWidth
                    size="medium"
                    value={phone}
                    onChange={(event) => {
                      const value = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 9);

                      setValue("phone", value, {
                        shouldValidate: false,
                        shouldDirty: true,
                      });
                    }}
                    error={showFieldError("phone")}
                    helperText={
                      fieldMessage("phone") ||
                      "أدخل رقم الجوال السعودي بدون مفتاح الدولة"
                    }
                    sx={inputStyles}
                    slotProps={{
                      htmlInput: {
                        inputMode: "numeric",
                        maxLength: 9,
                      },

                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <span className="font-bold text-[#4C107A]" dir="ltr">
                              +966
                            </span>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </div>

                {/* نوع النشاط */}
                <div data-aos="fade-up" data-aos-delay="200">
                  <TextField
                    {...register("business_type")}
                    label="نوع النشاط التجاري"
                    placeholder="مثال: شركة مقاولات، متجر، عيادة..."
                    fullWidth
                    size="medium"
                    error={showFieldError("business_type")}
                    helperText={fieldMessage("business_type")}
                    sx={inputStyles}
                  />
                </div>

                {/* الباقة */}
                <div data-aos="fade-up" data-aos-delay="250">
                  <Controller
                    name="package"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        select
                        label="الباقة المختارة"
                        fullWidth
                        size="medium"
                        error={showFieldError("package")}
                        helperText={fieldMessage("package")}
                        sx={inputStyles}
                      >
                        {packages.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </div>

                {/* موعد التنفيذ */}
                <div data-aos="fade-up" data-aos-delay="300">
                  <Controller
                    name="preferred_date"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        select
                        label="موعد التنفيذ المفضل"
                        fullWidth
                        size="medium"
                        error={showFieldError("preferred_date")}
                        helperText={fieldMessage("preferred_date")}
                        sx={inputStyles}
                      >
                        {schedules.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </div>

                {/* وسيلة التواصل */}
                <div data-aos="fade-up" data-aos-delay="350">
                  <Controller
                    name="contact_method"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        select
                        label="وسيلة التواصل المفضلة"
                        fullWidth
                        size="medium"
                        error={showFieldError("contact_method")}
                        helperText={fieldMessage("contact_method")}
                        sx={inputStyles}
                      >
                        {contactMethods.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </div>

                {/* الموافقة */}
                <div data-aos="fade-up" data-aos-delay="400">
                  <Controller
                    name="consent"
                    control={control}
                    render={({ field }) => (
                      <Box>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={field.value}
                              onChange={(event) =>
                                field.onChange(event.target.checked)
                              }
                              sx={{
                                color: "#4C107A",

                                "&.Mui-checked": {
                                  color: "#4C107A",
                                },
                              }}
                            />
                          }
                          label={
                            <Typography className="!text-sm !leading-7 !text-gray-600">
                              أوافق على تواصل فريق رواد الرقمية معي لمراجعة
                              متطلباتي وتقديم الاستشارة المناسبة.
                            </Typography>
                          }
                        />

                        {showFieldError("consent") && (
                          <FormHelperText error>
                            {fieldMessage("consent")}
                          </FormHelperText>
                        )}
                      </Box>
                    )}
                  />
                </div>

                {/* رسائل النجاح والخطأ */}
                {feedback && (
                  <div data-aos="zoom-in">
                    <Alert severity={feedback.type}>{feedback.message}</Alert>
                  </div>
                )}

                {/* زر الإرسال */}
                <div data-aos="zoom-in" data-aos-delay="450">
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isSubmitting}
                    endIcon={
                      isSubmitting ? (
                        <CircularProgress size={18} color="inherit" />
                      ) : (
                        <FaArrowLeft />
                      )
                    }
                    sx={{
                      minHeight: 56,
                      borderRadius: "14px",
                      backgroundColor: "#4C107A",
                      fontSize: "16px",
                      fontWeight: 800,
                      boxShadow: "none",

                      "& .MuiButton-endIcon": {
                        margin: 0,
                        marginInlineStart: "14px",
                      },

                      "&:hover": {
                        backgroundColor: "#351052",
                        boxShadow: "none",
                      },
                    }}
                  >
                    {isSubmitting ? "جاري إرسال الطلب..." : "إرسال طلب الموقع"}
                  </Button>
                </div>

                <p
                  data-aos="fade-up"
                  data-aos-delay="500"
                  className="text-center text-xs leading-7 text-gray-500"
                >
                  بإرسال النموذج، فأنت توافق على تواصل فريق رواد الرقمية معك
                  بخصوص طلبك.
                </p>
              </div>
            </form>
          </Paper>
        </Box>
      </Container>
    </section>
  );
}
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      // ═══════════════════════════════════════════════════════════
      // HOME PAGE + LANDING
      // ═══════════════════════════════════════════════════════════
      brand: 'Kabul University',
      language: 'Language',
      navigation: 'Navigation',

      // ✨ NEW — flat keys used by the redesigned HomePage.jsx
      login: 'Login',
      register: 'Register',
      logout: 'Sign out',
      dashboard: 'Dashboard',
      footerAbout:
        'A transparent, secure, and merit-based scholarship management platform built to help Kabul University students access the financial support they deserve.',
      footerLinks: 'Quick Links',
      footerAccount: 'Account',

      eyebrow: 'Scholarships • Kabul University',
      hero: {
        title: 'Scholarships, made simple and transparent.',
        description:
          'Apply to scholarships at Kabul University with a clear, guided process — from verifying your enrollment to receiving a decision.',
        apply: 'Start your application',
        howItWorks: 'How it works',
        verificationNote: 'Enrollment verification required before applying',
      },

      opportunities: {
        label: 'Opportunities',
        title: 'Everything you need in one place',
        description:
          'A modern platform built for students, verification officers, and the scholarship committee.',
        cta: 'Explore All Scholarships', // ✨ NEW
      },

      features: {
        eligible: {
          title: 'Automatic eligibility check',
          description:
            'Answer a few criteria questions — the system instantly tells you whether you qualify.',
        },
        review: {
          title: 'Transparent review',
          description:
            'Applications go through a structured review by officers and the committee, with full audit trail.',
        },
        notified: {
          title: 'Real-time notifications',
          description:
            'Get notified the moment your verification is approved or your application status changes.',
        },
      },

      process: {
        label: 'Process',
        title: 'From registration to decision',
        steps: {
          register: {
            title: 'Register',
            description: 'Create your student account with your university ID.',
          },
          verify: {
            title: 'Verify enrollment',
            description:
              'Upload your student ID document. An officer verifies your enrollment.',
          },
          apply: {
            title: 'Apply',
            description:
              'Browse open scholarships and apply with a guided eligibility form.',
          },
          decision: {
            title: 'Decision',
            description:
              'The committee reviews and scores applications. You are notified of the outcome.',
          },
        },
      },

      // ✨ NEW — stats section on the homepage
      stats: {
        scholarships: 'Available Scholarships',
        students: 'Registered Students',
        applications: 'Applications Reviewed',
        awards: 'Successful Awards',
        note: 'Sample statistics — live figures will appear once connected to the institutional database.',
      },

      // ✨ NEW — CTA section on the homepage
      cta: {
        title: 'Your Academic Future Starts Here',
        description: 'Take the next step toward achieving your educational dreams.',
      },

      footer: 'Kabul University Scholarship System',
      copyright: '© 2026 Kabul University. All rights reserved.',

      // ═══════════════════════════════════════════════════════════
      // NAVIGATION
      // ═══════════════════════════════════════════════════════════
      nav: {
        dashboard: 'Dashboard',
        browse: 'Browse',
        scholarships: 'Scholarships',
        myApplications: 'My Applications',
        profile: 'Profile',
        verifications: 'Verifications',
        applications: 'Applications',
        review: 'Review',
        signIn: 'Sign in',
        signOut: 'Sign out',
        home: 'Home',
        process: 'Process', // ✨ NEW
        support: 'Support', // ✨ NEW
      },

      // ═══════════════════════════════════════════════════════════
      // ROLES
      // ═══════════════════════════════════════════════════════════
      roles: {
        STUDENT: 'Student',
        OFFICER: 'Officer',
        COMMITTEE: 'Committee',
        ADMIN: 'Administrator',
      },

      // ═══════════════════════════════════════════════════════════
      // STATUS BADGES + legacy home keys (single source of truth)
      // ═══════════════════════════════════════════════════════════
      status: {
        SUBMITTED: 'Submitted',
        UNDER_REVIEW: 'Under review',
        APPROVED: 'Approved',
        REJECTED: 'Rejected',
        PENDING: 'Pending',
        ELIGIBLE: 'Eligible',
        NOT_ELIGIBLE: 'Not eligible',
        DRAFT: 'Draft',
        PUBLISHED: 'Published',
        CLOSED: 'Closed',
        // legacy home page keys
        label: 'Application status',
        title: 'Your application journey',
        description: 'Track every step from enrollment verification to final decision.',
        stepOne: 'Register & verify enrollment',
        stepTwo: 'Apply to open scholarships',
        stepThree: 'Receive your decision',
      },

      // ═══════════════════════════════════════════════════════════
      // BUTTONS
      // ═══════════════════════════════════════════════════════════
      btn: {
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        create: 'Create',
        update: 'Update',
        submit: 'Submit',
        submitApplication: 'Submit application',
        upload: 'Upload',
        uploading: 'Uploading…',
        approve: 'Approve',
        reject: 'Reject',
        back: 'Back',
        backToList: 'Back to list',
        refresh: 'Refresh',
        markUnderReview: 'Mark under review',
        saveScore: 'Save score',
      },

      // ═══════════════════════════════════════════════════════════
      // COMMON LABELS
      // ═══════════════════════════════════════════════════════════
      common: {
        loading: 'Loading…',
        noData: 'No data',
        universityId: 'University ID',
        username: 'Username',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm password',
        firstName: 'First name',
        lastName: 'Last name',
        language: 'Language',
        status: 'Status',
        submitted: 'Submitted',
        verified: 'Verified',
        notVerified: 'Not verified',
        total: 'Total',
        actions: 'Actions',
        reason: 'Reason',
        notes: 'Notes',
        score: 'Score',
        scholarship: 'Scholarship',
        student: 'Student',
        inQueue: 'In queue',
        search: 'Search',
      },

      // ═══════════════════════════════════════════════════════════
      // AUTH
      // ═══════════════════════════════════════════════════════════
      auth: {
        welcomeBack: 'Welcome back',
        signInSubtitle: 'Sign in to follow your verification and scholarship applications.',
        signInError: 'Username or password is incorrect.',
        createAccount: 'Create a student account',
        createAccountSubtitle:
          'Your account will remain pending until a university officer verifies your enrollment.',
        registerSuccess:
          'Registration received. Your account is waiting for university verification.',
        noAccount: "Don't have an account?",
        hasAccount: 'Already registered?',
      },

      // ═══════════════════════════════════════════════════════════
      // STUDENT
      // ═══════════════════════════════════════════════════════════
      student: {
        welcome: 'Welcome',
        yourVerification: 'Verification',
        verifiedMessage: 'Your university enrollment is verified.',
        pendingMessage: 'Your university verification is pending.',
        uploadDocs: 'Upload documents',
        quickActions: 'Quick actions',
        totalApplications: 'Total applications',
        eligibleApps: 'Eligible applications',
        approvedApps: 'Approved',
        pendingDocs: 'Verification pending',
        browseScholarships: 'Browse scholarships',
        browseScholarshipsDesc: 'See every published opportunity open for applications.',
        myApplications: 'My applications',
        myApplicationsDesc: 'Check eligibility results and application status.',
        verificationDesc: 'Upload enrollment documents and track verification.',
      },

      // ═══════════════════════════════════════════════════════════
      // OFFICER
      // ═══════════════════════════════════════════════════════════
      officer: {
        dashboardTitle: 'Officer Dashboard',
        dashboardSubtitle: 'Overview of verifications and applications across the system.',
        verificationsTitle: 'Verifications',
        applicationsTitle: 'Applications',
        totalDocs: 'Total documents',
        pendingReview: 'Pending review',
        approvedCount: 'Approved',
        rejectedCount: 'Rejected',
        totalApps: 'Total applications',
        submittedCount: 'Submitted',
        underReviewCount: 'Under review',
        quickActions: 'Quick actions',
        queueSubtitle: 'Review uploaded student documents and approve or reject enrollment.',
        applicationsSubtitle: 'Review submitted applications and update their status.',
        allCaughtUp: 'All caught up',
        noPending: 'There are no pending verification documents right now.',
      },

      // ═══════════════════════════════════════════════════════════
      // COMMITTEE
      // ═══════════════════════════════════════════════════════════
      committee: {
        dashboardTitle: 'Committee Dashboard',
        dashboardSubtitle: 'Review and score submitted applications.',
        scoreTitle: 'Committee score',
        notesPlaceholder: 'Add review notes…',
      },

      // ═══════════════════════════════════════════════════════════
      // ADMIN
      // ═══════════════════════════════════════════════════════════
      admin: {
        dashboardTitle: 'Admin Dashboard',
        dashboardSubtitle: 'High-level overview of the scholarship system.',
        manageTitle: 'Manage',
        totalScholarships: 'Total scholarships',
        published: 'Published',
        pendingVerifications: 'Pending verifications',
        submittedApplications: 'Submitted applications',
      },

      // ═══════════════════════════════════════════════════════════
      // SCHOLARSHIPS
      // ═══════════════════════════════════════════════════════════
      scholarships: {
        listTitle: 'Open Scholarships',
        listSubtitle: 'Every published opportunity currently accepting applications.',
        emptyTitle: 'No open scholarships',
        emptyDescription: 'There are no published scholarships right now. Check back soon.',
        closes: 'Closes',
        opens: 'Opens',
        awardAmount: 'Award amount',
        awardsAvailable: 'Awards available',
        eligibilityCriteria: 'Eligibility criteria',
        noCriteria: 'No criteria specified — anyone can apply.',
        criteriaCount: 'required',
        apply: 'Apply for this scholarship',
        notFound: 'Scholarship not found.',
        mustVerify: 'Your university enrollment must be verified before applying. Please go to your profile to upload a verification document.',
        alreadyApplied: 'You have already applied for this scholarship.',
        windowClosed: 'Application window has closed.',
        windowNotOpen: 'Application window has not opened yet.',
        notOpen: 'This scholarship is not open for applications.',
        onlyStudents: 'Only students can apply.',
      },

      // ═══════════════════════════════════════════════════════════
      // APPLICATIONS
      // ═══════════════════════════════════════════════════════════
      applications: {
        myTitle: 'My Applications',
        mySubtitle: "All scholarship applications you've submitted.",
        noAppsTitle: 'No applications yet',
        noAppsDescription: 'Browse open scholarships and submit your first application.',
        eligibilityBreakdown: 'Eligibility breakdown',
        applicantAnswers: 'Applicant answers',
        eligibilityResults: 'Eligibility results',
        applyTitle: 'Apply',
        applySubtitle: 'Fill in the eligibility criteria below to submit your application.',
        noCriteriaApply: 'This scholarship has no eligibility criteria. You can submit directly.',
        submittedFor: 'Submitted',
      },

      // ═══════════════════════════════════════════════════════════
      // PROFILE
      // ═══════════════════════════════════════════════════════════
      profile: {
        title: 'My Profile',
        subtitle: 'Manage your account and university enrollment verification.',
        account: 'Account',
        verification: 'Verification',
        alreadyVerified: 'Your enrollment is already verified.',
        alreadyVerifiedMsg: "You don't need to upload anything else.",
        pendingReview: 'A document is awaiting review.',
        pendingReviewMsg:
          'An officer will review it soon. You cannot upload another document until the current one is reviewed.',
        notVerified: 'Your account is not yet verified.',
        notVerifiedMsg: 'Upload a university document below to start the verification process.',
        submitDoc: 'Submit verification document',
        docType: 'Document type',
        file: 'File',
        chooseUpload: 'Choose a document type, pick a file, then click Upload.',
        submissionHistory: 'Submission history',
        noSubmissions: 'No submissions yet',
        noSubmissionsDesc: 'Upload your first verification document above.',
      },

      // ═══════════════════════════════════════════════════════════
      // NOTIFICATIONS
      // ═══════════════════════════════════════════════════════════
      notifications: {
        title: 'Notifications',
        markAllRead: 'Mark all read',
        empty: 'No notifications yet',
        loading: 'Loading…',
      },

      // ═══════════════════════════════════════════════════════════
      // ERRORS
      // ═══════════════════════════════════════════════════════════
      errors: {
        couldNotLoad: 'Could not load data.',
        somethingWrong: 'Something went wrong',
        reload: 'Reload page',
        notFound: 'Page not found',
        notFoundDesc: "The page you tried to open doesn't exist.",
        goHome: 'Go home',
      },
    },
  },

  fa: {
    translation: {
      // ═══════════════════════════════════════════════════════════
      // HOME PAGE + LANDING
      // ═══════════════════════════════════════════════════════════
      brand: 'پوهنتون کابل',
      language: 'زبان',
      navigation: 'ناوبری',

      // ✨ NEW
      login: 'ورود',
      register: 'ثبت‌نام',
      logout: 'خروج',
      dashboard: 'داشبورد',
      footerAbout:
        'یک پلتفرم مدیریت بورسیه شفاف، امن و مبتنی بر شایستگی که برای کمک به محصلان پوهنتون کابل در دسترسی به حمایت مالی ساخته شده است.',
      footerLinks: 'لینک‌های سریع',
      footerAccount: 'حساب',

      eyebrow: 'بورسیه‌ها • پوهنتون کابل',
      hero: {
        title: 'بورسیه‌ها، ساده و شفاف.',
        description:
          'با یک فرآیند روشن و هدایت‌شده برای بورسیه‌های پوهنتون کابل درخواست دهید — از تأیید ثبت‌نام تا دریافت نتیجه.',
        apply: 'درخواست خود را آغاز کنید',
        howItWorks: 'چگونه کار می‌کند',
        verificationNote: 'تأیید ثبت‌نام قبل از درخواست الزامی است',
      },

      opportunities: {
        label: 'فرصت‌ها',
        title: 'همه چیز در یک جا',
        description:
          'یک پلتفرم مدرن ساخته شده برای محصلان، کارمندان تأیید و کمیته بورسیه.',
        cta: 'مشاهده همه بورسیه‌ها', // ✨ NEW
      },

      features: {
        eligible: {
          title: 'بررسی خودکار واجد شرایط بودن',
          description:
            'به چند سؤال معیار پاسخ دهید — سیستم فوراً به شما می‌گوید واجد شرایط هستید یا نه.',
        },
        review: {
          title: 'بررسی شفاف',
          description:
            'درخواست‌ها از طریق یک بررسی ساختاریافته توسط کارمندان و کمیته، با سابقه کامل حسابرسی.',
        },
        notified: {
          title: 'اعلان‌های بلادرنگ',
          description:
            'لحظه‌ای که تأیید شما تأیید شد یا وضعیت درخواست شما تغییر کرد، مطلع شوید.',
        },
      },

      process: {
        label: 'فرآیند',
        title: 'از ثبت‌نام تا تصمیم',
        steps: {
          register: {
            title: 'ثبت‌نام',
            description: 'حساب محصلی خود را با شماره محصلی خود ایجاد کنید.',
          },
          verify: {
            title: 'تأیید ثبت‌نام',
            description:
              'سند شناسه محصلی خود را بارگذاری کنید. یک کارمند ثبت‌نام شما را تأیید می‌کند.',
          },
          apply: {
            title: 'درخواست',
            description:
              'بورسیه‌های باز را مرور کنید و با یک فرم واجد شرایط بودن هدایت‌شده درخواست دهید.',
          },
          decision: {
            title: 'تصمیم',
            description:
              'کمیته درخواست‌ها را بررسی و امتیازدهی می‌کند. شما از نتیجه مطلع می‌شوید.',
          },
        },
      },

      // ✨ NEW
      stats: {
        scholarships: 'بورسیه‌های موجود',
        students: 'محصلان ثبت‌شده',
        applications: 'درخواست‌های بررسی‌شده',
        awards: 'بورسیه‌های اعطاشده',
        note: 'آمار نمونه — ارقام واقعی پس از اتصال به پایگاه داده مؤسسه نمایش داده می‌شود.',
      },

      // ✨ NEW
      cta: {
        title: 'آینده تحصیلی شما از اینجا آغاز می‌شود',
        description: 'قدم بعدی را به سوی تحقق رؤیاهای تحصیلی خود بردارید.',
      },

      footer: 'سیستم بورسیه پوهنتون کابل',
      copyright: '© ۲۰۲۶ پوهنتون کابل. تمام حقوق محفوظ است.',

      // ═══════════════════════════════════════════════════════════
      // NAVIGATION
      // ═══════════════════════════════════════════════════════════
      nav: {
        dashboard: 'داشبورد',
        browse: 'مرور',
        scholarships: 'بورسیه‌ها',
        myApplications: 'درخواست‌های من',
        profile: 'پروفایل',
        verifications: 'تاییدها',
        applications: 'درخواست‌ها',
        review: 'بررسی',
        signIn: 'ورود',
        signOut: 'خروج',
        home: 'خانه',
        process: 'فرآیند', // ✨ NEW
        support: 'پشتیبانی', // ✨ NEW
      },

      roles: {
        STUDENT: 'محصل',
        OFFICER: 'کارمند',
        COMMITTEE: 'کمیته',
        ADMIN: 'مدیر',
      },

      status: {
        SUBMITTED: 'ارسال شده',
        UNDER_REVIEW: 'در حال بررسی',
        APPROVED: 'تأیید شده',
        REJECTED: 'رد شده',
        PENDING: 'در انتظار',
        ELIGIBLE: 'واجد شرایط',
        NOT_ELIGIBLE: 'غیر واجد شرایط',
        DRAFT: 'پیش‌نویس',
        PUBLISHED: 'منتشر شده',
        CLOSED: 'بسته شده',
        label: 'وضعیت درخواست',
        title: 'سفر درخواست شما',
        description: 'هر مرحله را از تأیید ثبت‌نام تا تصمیم نهایی پیگیری کنید.',
        stepOne: 'ثبت‌نام و تأیید ثبت‌نام',
        stepTwo: 'درخواست برای بورسیه‌های باز',
        stepThree: 'دریافت تصمیم شما',
      },

      btn: {
        save: 'ذخیره',
        cancel: 'لغو',
        delete: 'حذف',
        edit: 'ویرایش',
        create: 'ایجاد',
        update: 'به‌روزرسانی',
        submit: 'ارسال',
        submitApplication: 'ارسال درخواست',
        upload: 'بارگذاری',
        uploading: 'در حال بارگذاری…',
        approve: 'تأیید',
        reject: 'رد',
        back: 'بازگشت',
        backToList: 'بازگشت به فهرست',
        refresh: 'تازه‌سازی',
        markUnderReview: 'علامت‌گذاری در حال بررسی',
        saveScore: 'ذخیره امتیاز',
      },

      common: {
        loading: 'در حال بارگذاری…',
        noData: 'داده‌ای موجود نیست',
        universityId: 'شماره محصلی',
        username: 'نام کاربری',
        email: 'ایمیل',
        password: 'رمز عبور',
        confirmPassword: 'تأیید رمز عبور',
        firstName: 'نام',
        lastName: 'نام خانوادگی',
        language: 'زبان',
        status: 'وضعیت',
        submitted: 'ارسال شده',
        verified: 'تأیید شده',
        notVerified: 'تأیید نشده',
        total: 'مجموع',
        actions: 'اقدامات',
        reason: 'دلیل',
        notes: 'یادداشت‌ها',
        score: 'امتیاز',
        scholarship: 'بورسیه',
        student: 'محصل',
        inQueue: 'در صف',
        search: 'جستجو',
      },

      auth: {
        welcomeBack: 'خوش آمدید',
        signInSubtitle: 'برای پیگیری تأیید و درخواست‌های بورسیه وارد شوید.',
        signInError: 'نام کاربری یا رمز عبور نادرست است.',
        createAccount: 'حساب محصلی ایجاد کنید',
        createAccountSubtitle:
          'حساب شما تا زمان تأیید ثبت‌نام توسط کارمند پوهنتون در حالت انتظار باقی می‌ماند.',
        registerSuccess: 'ثبت‌نام شما دریافت شد. حساب شما در انتظار تأیید پوهنتون است.',
        noAccount: 'حساب ندارید؟',
        hasAccount: 'قبلاً ثبت‌نام کرده‌اید؟',
      },

      student: {
        welcome: 'خوش آمدید',
        yourVerification: 'تأیید',
        verifiedMessage: 'ثبت‌نام پوهنتون شما تأیید شده است.',
        pendingMessage: 'تأیید پوهنتون شما در انتظار است.',
        uploadDocs: 'بارگذاری اسناد',
        quickActions: 'اقدامات سریع',
        totalApplications: 'کل درخواست‌ها',
        eligibleApps: 'درخواست‌های واجد شرایط',
        approvedApps: 'تأیید شده',
        pendingDocs: 'در انتظار تأیید',
        browseScholarships: 'مرور بورسیه‌ها',
        browseScholarshipsDesc: 'همه فرصت‌های منتشر شده برای درخواست را ببینید.',
        myApplications: 'درخواست‌های من',
        myApplicationsDesc: 'نتایج واجد شرایط بودن و وضعیت درخواست را ببینید.',
        verificationDesc: 'اسناد ثبت‌نام را بارگذاری کنید و تأیید را پیگیری کنید.',
      },

      officer: {
        dashboardTitle: 'داشبورد کارمند',
        dashboardSubtitle: 'نمای کلی تاییدها و درخواست‌ها در سراسر سیستم.',
        verificationsTitle: 'تاییدها',
        applicationsTitle: 'درخواست‌ها',
        totalDocs: 'کل اسناد',
        pendingReview: 'در انتظار بررسی',
        approvedCount: 'تأیید شده',
        rejectedCount: 'رد شده',
        totalApps: 'کل درخواست‌ها',
        submittedCount: 'ارسال شده',
        underReviewCount: 'در حال بررسی',
        quickActions: 'اقدامات سریع',
        queueSubtitle: 'اسناد بارگذاری شده محصلان را بررسی و ثبت‌نام را تأیید یا رد کنید.',
        applicationsSubtitle: 'درخواست‌های ارسال شده را بررسی و وضعیت را به‌روزرسانی کنید.',
        allCaughtUp: 'همه چیز بررسی شده',
        noPending: 'در حال حاضر هیچ سند تایید در انتظار وجود ندارد.',
      },

      committee: {
        dashboardTitle: 'داشبورد کمیته',
        dashboardSubtitle: 'درخواست‌های ارسال شده را بررسی و امتیاز دهید.',
        scoreTitle: 'امتیاز کمیته',
        notesPlaceholder: 'یادداشت بررسی اضافه کنید…',
      },

      admin: {
        dashboardTitle: 'داشبورد مدیر',
        dashboardSubtitle: 'نمای کلی سطح بالا از سیستم بورسیه.',
        manageTitle: 'مدیریت',
        totalScholarships: 'کل بورسیه‌ها',
        published: 'منتشر شده',
        pendingVerifications: 'تاییدهای در انتظار',
        submittedApplications: 'درخواست‌های ارسال شده',
      },

      scholarships: {
        listTitle: 'بورسیه‌های باز',
        listSubtitle: 'همه فرصت‌های منتشر شده که در حال حاضر درخواست می‌پذیرند.',
        emptyTitle: 'بورسیه باز وجود ندارد',
        emptyDescription: 'در حال حاضر هیچ بورسیه منتشر شده‌ای وجود ندارد. بعداً دوباره بررسی کنید.',
        closes: 'بسته می‌شود',
        opens: 'باز می‌شود',
        awardAmount: 'مبلغ جایزه',
        awardsAvailable: 'جوایز موجود',
        eligibilityCriteria: 'معیارهای واجد شرایط بودن',
        noCriteria: 'هیچ معیاری مشخص نشده — هر کسی می‌تواند درخواست دهد.',
        criteriaCount: 'الزامی',
        apply: 'برای این بورسیه درخواست دهید',
        notFound: 'بورسیه یافت نشد.',
        mustVerify: 'ثبت‌نام پوهنتون شما باید قبل از درخواست تأیید شود. لطفاً به پروفایل خود بروید تا سند تأیید بارگذاری کنید.',
        alreadyApplied: 'شما قبلاً برای این بورسیه درخواست داده‌اید.',
        windowClosed: 'پنجره درخواست بسته شده است.',
        windowNotOpen: 'پنجره درخواست هنوز باز نشده است.',
        notOpen: 'این بورسیه برای درخواست باز نیست.',
        onlyStudents: 'فقط محصلان می‌توانند درخواست دهند.',
      },

      applications: {
        myTitle: 'درخواست‌های من',
        mySubtitle: 'همه درخواست‌های بورسیه‌ای که ارسال کرده‌اید.',
        noAppsTitle: 'هنوز درخواستی وجود ندارد',
        noAppsDescription: 'بورسیه‌های باز را مرور کنید و اولین درخواست خود را ارسال کنید.',
        eligibilityBreakdown: 'جزئیات واجد شرایط بودن',
        applicantAnswers: 'پاسخ‌های متقاضی',
        eligibilityResults: 'نتایج واجد شرایط بودن',
        applyTitle: 'درخواست',
        applySubtitle: 'معیارهای واجد شرایط بودن زیر را برای ارسال درخواست پر کنید.',
        noCriteriaApply: 'این بورسیه هیچ معیار واجد شرایط بودن ندارد. می‌توانید مستقیماً ارسال کنید.',
        submittedFor: 'ارسال شده',
      },

      profile: {
        title: 'پروفایل من',
        subtitle: 'حساب خود و تأیید ثبت‌نام پوهنتون را مدیریت کنید.',
        account: 'حساب',
        verification: 'تأیید',
        alreadyVerified: 'ثبت‌نام شما قبلاً تأیید شده است.',
        alreadyVerifiedMsg: 'نیازی به بارگذاری چیز دیگری ندارید.',
        pendingReview: 'یک سند در انتظار بررسی است.',
        pendingReviewMsg:
          'کارمند به زودی آن را بررسی می‌کند. تا زمانی که سند فعلی بررسی نشود نمی‌توانید سند دیگری بارگذاری کنید.',
        notVerified: 'حساب شما هنوز تأیید نشده است.',
        notVerifiedMsg: 'برای شروع فرآیند تأیید، یک سند پوهنتون در زیر بارگذاری کنید.',
        submitDoc: 'ارسال سند تأیید',
        docType: 'نوع سند',
        file: 'فایل',
        chooseUpload: 'یک نوع سند انتخاب کنید، یک فایل انتخاب کنید، سپس روی بارگذاری کلیک کنید.',
        submissionHistory: 'تاریخچه ارسال',
        noSubmissions: 'هنوز ارسالی وجود ندارد',
        noSubmissionsDesc: 'اولین سند تأیید خود را در بالا بارگذاری کنید.',
      },

      notifications: {
        title: 'اعلان‌ها',
        markAllRead: 'همه را خوانده علامت بزن',
        empty: 'هنوز اعلانی وجود ندارد',
        loading: 'در حال بارگذاری…',
      },

      errors: {
        couldNotLoad: 'داده‌ها بارگذاری نشد.',
        somethingWrong: 'مشکلی پیش آمد',
        reload: 'بارگذاری مجدد صفحه',
        notFound: 'صفحه یافت نشد',
        notFoundDesc: 'صفحه‌ای که می‌خواستید باز کنید وجود ندارد.',
        goHome: 'رفتن به خانه',
      },
    },
  },

  ps: {
    translation: {
      // ═══════════════════════════════════════════════════════════
      // HOME PAGE + LANDING
      // ═══════════════════════════════════════════════════════════
      brand: 'د کابل پوهنتون',
      language: 'ژبه',
      navigation: 'تګ راتګ',

      // ✨ NEW
      login: 'ننوتل',
      register: 'ثبت‌نام',
      logout: 'وتل',
      dashboard: 'ډشبورډ',
      footerAbout:
        'یو روښانه، خوندي او د وړتیا پر بنسټ د بورس مدیریت پلیټفارم چې د کابل پوهنتون محصلانو سره د مالي ملاتړ په ترلاسه کولو کې مرسته کوي.',
      footerLinks: 'چټکې لینکونه',
      footerAccount: 'حساب',

      eyebrow: 'بورسونه • د کابل پوهنتون',
      hero: {
        title: 'بورسونه، اسانه او روښانه.',
        description:
          'د کابل پوهنتون بورسونو لپاره په یوه روښانه او لارښود شوي بهیر کې غوښتنه وکړئ — ستاسو د شمولیت تایید څخه تر پایلي ترلاسه کولو پورې.',
        apply: 'خپله غوښتنه پیل کړئ',
        howItWorks: 'دا څنګه کار کوي',
        verificationNote: 'د غوښتنې دمخه د شمولیت تایید اړین دی',
      },

      opportunities: {
        label: 'فرصتونه',
        title: 'هر څه په یو ځای کې',
        description:
          'یو عصري پلیټفارم چې د محصلانو، تایید کارکوونکو او د بورس کمیټې لپاره جوړ شوی.',
        cta: 'ټول بورسونه وګورئ', // ✨ NEW
      },

      features: {
        eligible: {
          title: 'د وړتیا اتوماتیک چک',
          description:
            'د معیار څو پوښتنو ته ځواب ورکړئ — سیسټم سمدلاسه تاسو ته وایي چې تاسو وړ یاست که نه.',
        },
        review: {
          title: 'روښانه بیاکتنه',
          description:
            'غوښتنې د کارکوونکو او کمیټې لخوا د جوړښت شوې بیاکتنې څخه تیریږي، د بشپړې پلټنې سره.',
        },
        notified: {
          title: 'په ریښتیني وخت کې خبرتیاوې',
          description:
            'هرهغه شیبه چې ستاسو تایید تایید شي یا ستاسو د غوښتنې حالت بدل شي، خبر اوسئ.',
        },
      },

      process: {
        label: 'بهیر',
        title: 'د ثبت‌نام څخه تر پریکړې',
        steps: {
          register: {
            title: 'ثبت‌نام',
            description: 'د خپل پوهنتون پېژندنې سره خپل د محصل حساب جوړ کړئ.',
          },
          verify: {
            title: 'د شمولیت تایید',
            description:
              'د محصل پېژندنې سند پورته کړئ. یو کارکوونکی ستاسو شمولیت تاییدوي.',
          },
          apply: {
            title: 'غوښتنه',
            description:
              'خلاص بورسونه وګورئ او د وړتیا د لارښود شوې فورمې سره غوښتنه وکړئ.',
          },
          decision: {
            title: 'پریکړه',
            description:
              'کمیټه غوښتنې بیاکتنه او نمره ورکوي. تاسو ته د پایلې خبر ورکول کیږي.',
          },
        },
      },

      // ✨ NEW
      stats: {
        scholarships: 'شته بورسونه',
        students: 'ثبت شوي محصلان',
        applications: 'بیاکتل شوې غوښتنې',
        awards: 'بریالي بورسونه',
        note: 'د نمونې احصایې — ریښتیني شمیرې به د مؤسسې ډیټابیس سره د نښلولو وروسته ښکاره شي.',
      },

      // ✨ NEW
      cta: {
        title: 'ستاسو علمي راتلونکی دلته پیل کیږي',
        description: 'خپلو علمي خوبونو ته د رسیدو لپاره بل ګام پورته کړئ.',
      },

      footer: 'د کابل پوهنتون د بورس سیسټم',
      copyright: '© ۲۰۲۶ کابل پوهنتون. ټول حقوق محفوظ دي.',

      // ═══════════════════════════════════════════════════════════
      // NAVIGATION
      // ═══════════════════════════════════════════════════════════
      nav: {
        dashboard: 'ډشبورډ',
        browse: 'کتل',
        scholarships: 'بورسونه',
        myApplications: 'زما غوښتنې',
        profile: 'پروفایل',
        verifications: 'تاییدونه',
        applications: 'غوښتنې',
        review: 'بیاکتنه',
        signIn: 'ننوتل',
        signOut: 'وتل',
        home: 'کور',
        process: 'بهیر', // ✨ NEW
        support: 'ملاتړ', // ✨ NEW
      },

      roles: {
        STUDENT: 'محصل',
        OFFICER: 'کارکوونکی',
        COMMITTEE: 'کمیټه',
        ADMIN: 'مدیر',
      },

      status: {
        SUBMITTED: 'سپارل شوی',
        UNDER_REVIEW: 'تر بیاکتنې لاندې',
        APPROVED: 'تایید شوی',
        REJECTED: 'رد شوی',
        PENDING: 'په انتظار',
        ELIGIBLE: 'وړ',
        NOT_ELIGIBLE: 'ناقص',
        DRAFT: 'مسوده',
        PUBLISHED: 'خپور شوی',
        CLOSED: 'بند شوی',
        label: 'د غوښتنې حالت',
        title: 'ستاسو د غوښتنې سفر',
        description: 'هر ګام تعقیب کړئ — د شمولیت تایید څخه تر وروستي پریکړې پورې.',
        stepOne: 'ثبت‌نام او د شمولیت تایید',
        stepTwo: 'د خلاصو بورسونو لپاره غوښتنه',
        stepThree: 'خپله پریکړه ترلاسه کړئ',
      },

      btn: {
        save: 'خوندي کول',
        cancel: 'لغوه',
        delete: 'حذف',
        edit: 'سمون',
        create: 'جوړول',
        update: 'تازه کول',
        submit: 'سپارل',
        submitApplication: 'غوښتنه وسپارئ',
        upload: 'پورته کول',
        uploading: 'پورته کول…',
        approve: 'تایید',
        reject: 'رد',
        back: 'بیرته',
        backToList: 'بیرته لیست ته',
        refresh: 'تازه کول',
        markUnderReview: 'تر بیاکتنې لاندې وټاکه',
        saveScore: 'نمره خوندي کړه',
      },

      common: {
        loading: 'بارول…',
        noData: 'هیڅ معلومات نشته',
        universityId: 'د محصل پېژندنه',
        username: 'کارن نوم',
        email: 'برېښنالیک',
        password: 'پټنوم',
        confirmPassword: 'پټنوم تایید کړئ',
        firstName: 'نوم',
        lastName: 'تخلص',
        language: 'ژبه',
        status: 'حالت',
        submitted: 'سپارل شوی',
        verified: 'تایید شوی',
        notVerified: 'نه دی تایید شوی',
        total: 'ټول',
        actions: 'اقدامات',
        reason: 'دلیل',
        notes: 'یادښتونه',
        score: 'نمره',
        scholarship: 'بورس',
        student: 'محصل',
        inQueue: 'په قطار کې',
        search: 'لټون',
      },

      auth: {
        welcomeBack: 'بیا ښه راغلاست',
        signInSubtitle: 'د خپل تایید او بورس غوښتنې د تعقیب لپاره ننوزئ.',
        signInError: 'کارن نوم یا پټنوم ناسم دی.',
        createAccount: 'د محصل حساب جوړ کړئ',
        createAccountSubtitle:
          'ستاسو حساب به تر هغه د انتظار په حالت کې وي چې د پوهنتون کارکوونکی مو شمولیت تایید کړي.',
        registerSuccess: 'ستاسو ثبت‌نام ترلاسه شو. حساب مو د پوهنتون تایید ته په تمه دی.',
        noAccount: 'حساب نه لرئ؟',
        hasAccount: 'دمخه ثبت شوي یاست؟',
      },

      student: {
        welcome: 'ښه راغلاست',
        yourVerification: 'تایید',
        verifiedMessage: 'ستاسو د پوهنتون شمولیت تایید شوی دی.',
        pendingMessage: 'ستاسو د پوهنتون تایید په انتظار کې دی.',
        uploadDocs: 'اسناد پورته کړئ',
        quickActions: 'چټک اقدامات',
        totalApplications: 'ټولې غوښتنې',
        eligibleApps: 'وړ غوښتنې',
        approvedApps: 'تایید شوي',
        pendingDocs: 'تایید ته انتظار',
        browseScholarships: 'بورسونه وګورئ',
        browseScholarshipsDesc: 'ټولې خپرې شوې فرصتونه وګورئ.',
        myApplications: 'زما غوښتنې',
        myApplicationsDesc: 'د وړتیا پایلې او د غوښتنې حالت وګورئ.',
        verificationDesc: 'د شمولیت اسناد پورته کړئ او تایید تعقیب کړئ.',
      },

      officer: {
        dashboardTitle: 'د کارکوونکي ډشبورډ',
        dashboardSubtitle: 'په ټول سیسټم کې د تاییدونو او غوښتنو عمومي کتنه.',
        verificationsTitle: 'تاییدونه',
        applicationsTitle: 'غوښتنې',
        totalDocs: 'ټول اسناد',
        pendingReview: 'د بیاکتنې په انتظار',
        approvedCount: 'تایید شوي',
        rejectedCount: 'رد شوي',
        totalApps: 'ټولې غوښتنې',
        submittedCount: 'سپارل شوي',
        underReviewCount: 'تر بیاکتنې لاندې',
        quickActions: 'چټک اقدامات',
        queueSubtitle: 'د محصلانو پورته شوي اسناد وګورئ او شمولیت تایید یا رد کړئ.',
        applicationsSubtitle: 'سپارل شوې غوښتنې بیاکتنه کړئ او حالت تازه کړئ.',
        allCaughtUp: 'ټول سم دي',
        noPending: 'اوس مهال هیڅ د تایید په انتظار سند نشته.',
      },

      committee: {
        dashboardTitle: 'د کمیټې ډشبورډ',
        dashboardSubtitle: 'سپارل شوې غوښتنې بیاکتنه او نمره ورکړئ.',
        scoreTitle: 'د کمیټې نمره',
        notesPlaceholder: 'د بیاکتنې یادښتونه اضافه کړئ…',
      },

      admin: {
        dashboardTitle: 'د مدیر ډشبورډ',
        dashboardSubtitle: 'د بورس سیسټم لوړې کچې عمومي کتنه.',
        manageTitle: 'مدیریت',
        totalScholarships: 'ټول بورسونه',
        published: 'خپاره شوي',
        pendingVerifications: 'د انتظار تاییدونه',
        submittedApplications: 'سپارل شوې غوښتنې',
      },

      scholarships: {
        listTitle: 'خلاص بورسونه',
        listSubtitle: 'ټول خپاره شوي فرصتونه چې اوس غوښتنې مني.',
        emptyTitle: 'خلاص بورس نشته',
        emptyDescription: 'اوس مهال هیڅ خپور شوی بورس نشته. وروسته بیا وګورئ.',
        closes: 'بندېږي',
        opens: 'خلاصېږي',
        awardAmount: 'د جایزې اندازه',
        awardsAvailable: 'شته جایزې',
        eligibilityCriteria: 'د وړتیا معیارونه',
        noCriteria: 'هیڅ معیار نه دی ټاکل شوی — هرڅوک غوښتنه کولی شي.',
        criteriaCount: 'اړین',
        apply: 'د دې بورس لپاره غوښتنه وکړئ',
        notFound: 'بورس ونه موندل شو.',
        mustVerify: 'ستاسو د پوهنتون شمولیت باید د غوښتنې دمخه تایید شي. مهرباني وکړئ خپل پروفایل ته لاړ شئ.',
        alreadyApplied: 'تاسو دمخه د دې بورس لپاره غوښتنه کړې ده.',
        windowClosed: 'د غوښتنې کړکۍ بنده شوې ده.',
        windowNotOpen: 'د غوښتنې کړکۍ لا نه ده خلاصه شوې.',
        notOpen: 'دا بورس د غوښتنو لپاره نه دی خلاص.',
        onlyStudents: 'یوازې محصلان کولی شي غوښتنه وکړي.',
      },

      applications: {
        myTitle: 'زما غوښتنې',
        mySubtitle: 'ټولې بورس غوښتنې چې تاسو سپارلې دي.',
        noAppsTitle: 'لا هیڅ غوښتنه نشته',
        noAppsDescription: 'خلاص بورسونه وګورئ او لومړنې غوښتنه وسپارئ.',
        eligibilityBreakdown: 'د وړتیا تفصیل',
        applicantAnswers: 'د غوښتونکي ځوابونه',
        eligibilityResults: 'د وړتیا پایلې',
        applyTitle: 'غوښتنه',
        applySubtitle: 'د غوښتنې سپارلو لپاره لاندې معیارونه ډک کړئ.',
        noCriteriaApply: 'دا بورس هیڅ معیار نه لري. تاسو کولی شئ مستقیم وسپارئ.',
        submittedFor: 'سپارل شوی',
      },

      profile: {
        title: 'زما پروفایل',
        subtitle: 'خپل حساب او د پوهنتون شمولیت تایید مدیریت کړئ.',
        account: 'حساب',
        verification: 'تایید',
        alreadyVerified: 'ستاسو شمولیت دمخه تایید شوی دی.',
        alreadyVerifiedMsg: 'تاسو نور څه پورته کولو ته اړتیا نلرئ.',
        pendingReview: 'یو سند د بیاکتنې په انتظار دی.',
        pendingReviewMsg:
          'کارکوونکی به ژر یې وګوري. تاسو تر هغه چې اوسنی سند بیاکتنه نه شي بل سند نشئ پورته کولی.',
        notVerified: 'ستاسو حساب لا نه دی تایید شوی.',
        notVerifiedMsg: 'د تایید بهیر پیلولو لپاره لاندې یو سند پورته کړئ.',
        submitDoc: 'د تایید سند وسپارئ',
        docType: 'د سند ډول',
        file: 'دوتنه',
        chooseUpload: 'د سند ډول وټاکئ، یوه دوتنه وټاکئ، بیا پورته کول کلیک وکړئ.',
        submissionHistory: 'د سپارلو تاریخ',
        noSubmissions: 'لا هیڅ سپارل نشته',
        noSubmissionsDesc: 'لومړی د تایید سند پورته کړئ.',
      },

      notifications: {
        title: 'خبرتیاوې',
        markAllRead: 'ټولې لوستل شوې وټاکه',
        empty: 'لا هیڅ خبرتیا نشته',
        loading: 'بارول…',
      },

      errors: {
        couldNotLoad: 'معلومات بار نشول.',
        somethingWrong: 'یوه ستونزه رامنځته شوه',
        reload: 'پاڼه بیا پورته کړه',
        notFound: 'پاڼه ونه موندل شوه',
        notFoundDesc: 'هغه پاڼه چې تاسو یې خلاصول غوښتل شتون نلري.',
        goHome: 'کور ته لاړ شه',
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('lang') || 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
import type { PictureProblem } from "@/lib/avatar-picture";
import type { Locale } from "@/lib/locales";
import type { Section } from "@/lib/sections";

/** Texts of the pages in one language. */
interface Messages {
  language: string;
  navigation: string;
  sections: { docs: string; pricing: string; blog: string };
  wait: string;
  fields: {
    name: string;
    email: string;
    password: string;
    passwordWithLimit: string;
    newPassword: string;
  };
  notFound: { title: string; home: string };
  profile: {
    title: string;
    avatar: {
      label: string;
      upload: string;
      replace: string;
      remove: string;
      requirements: string;
      problems: Record<PictureProblem, string>;
    };
    language: string;
    languageHint: string;
    save: string;
    saving: string;
    signOut: string;
  };
  account: Record<Section, string> & {
    title: string;
    email: string;
    compactPanel: string;
    widePanel: string;
  };
  signOutEverywhere: {
    title: string;
    note: string;
    action: string;
    question: string;
    consequence: string;
    confirm: string;
    cancel: string;
  };
  toast: { saved: string; passwordChanged: string; offline: string };
  changePassword: {
    title: string;
    currentPassword: string;
    note: string;
    newPassword: string;
    requirement: string;
  };
  signIn: {
    title: string;
    submit: string;
    signUp: string;
    forgotPassword: string;
  };
  signUp: { title: string; submit: string; success: string; signIn: string };
  forgotPassword: {
    title: string;
    submit: string;
    success: string;
    signIn: string;
  };
  resetPassword: {
    title: string;
    submit: string;
    success: string;
    expired: string;
    requestLink: string;
    signIn: string;
  };
  consent: {
    pageTitle: string;
    title: (app: string) => string;
    text: (app: string, email: string) => string;
    submit: string;
    unknownTitle: string;
    unknownText: string;
  };
  errors: {
    rateLimit: string;
    unknown: string;
    codes: Record<string, string>;
  };
}

/** Texts of the pages in each language. */
export const messages: Record<Locale, Messages> = {
  en: {
    language: "Language",
    navigation: "Navigation",
    sections: { docs: "Docs", pricing: "Pricing", blog: "Blog" },
    wait: "Please wait…",
    fields: {
      name: "Name",
      email: "Email",
      password: "Password",
      passwordWithLimit: "Password, at least 8 characters",
      newPassword: "New password, at least 8 characters",
    },
    notFound: { title: "Page not found", home: "Go to the home page" },
    profile: {
      title: "Plotno account",
      avatar: {
        label: "Avatar",
        upload: "Upload a picture",
        replace: "Replace",
        remove: "Remove",
        requirements: "JPG, PNG or WebP, up to 10 MB",
        problems: {
          size: "The file is larger than 10 MB.",
          type: "This is not a JPG, PNG or WebP.",
          damaged: "The file is damaged.",
        },
      },
      language: "Language",
      languageHint: "One for all Plotno products",
      save: "Save",
      saving: "Saving…",
      signOut: "Sign out",
    },
    account: {
      title: "Plotno account",
      general: "General",
      security: "Security and sign-in",
      email: "Email for sign-in",
      compactPanel: "Collapse the sidebar",
      widePanel: "Expand the sidebar",
    },
    signOutEverywhere: {
      title: "Sign out everywhere",
      note: "You will be signed out here, on other devices and in the Mac apps.",
      action: "Sign out everywhere",
      question: "Sign out everywhere?",
      consequence: "You will need to sign in again on each device.",
      confirm: "Sign out",
      cancel: "Cancel",
    },
    toast: {
      saved: "Saved",
      passwordChanged: "Password changed",
      offline: "No connection. Try again.",
    },
    changePassword: {
      title: "Password",
      currentPassword: "Current password",
      note: "After the change you will be signed out on other devices and in the Mac apps.",
      newPassword: "New password",
      requirement: "At least 8 characters",
    },
    signIn: {
      title: "Sign in",
      submit: "Sign in",
      signUp: "Create an account",
      forgotPassword: "Forgot password?",
    },
    signUp: {
      title: "Create an account",
      submit: "Create an account",
      success:
        "We sent you an email. Open the link in it to confirm your address.",
      signIn: "Already have an account? Sign in",
    },
    forgotPassword: {
      title: "Reset password",
      submit: "Send the link",
      success:
        "If this account exists, we sent an email with a link to reset the password.",
      signIn: "Back to sign in",
    },
    resetPassword: {
      title: "New password",
      submit: "Save the password",
      success: "The password is changed. You can sign in now.",
      expired: "This link has expired.",
      requestLink: "Request a new one",
      signIn: "Go to sign in",
    },
    consent: {
      pageTitle: "Sign in to an app",
      title: (app) => `Sign in to ${app}`,
      text: (app, email) =>
        `The ${app} app on this computer will get your name and your email ${email}. If you did not start this, close the page.`,
      submit: "Allow",
      unknownTitle: "App not found",
      unknownText: "Go back to the app and start signing in again.",
    },
    errors: {
      rateLimit: "Too many attempts. Wait a little and try again.",
      unknown: "Something went wrong. Please try again.",
      codes: {
        EMAIL_REQUIRED: "Enter your email.",
        PASSWORD_REQUIRED: "Enter your password.",
        CURRENT_PASSWORD_REQUIRED: "Enter your current password.",
        NEW_PASSWORD_REQUIRED: "Enter a new password.",
        INVALID_PASSWORD: "Wrong current password.",
        INVALID_NAME: "Enter a name, up to 100 characters.",
        INVALID_EMAIL_OR_PASSWORD: "Wrong email or password.",
        EMAIL_NOT_VERIFIED:
          "The email is not confirmed. We sent you a new link.",
        INVALID_EMAIL: "Check the email address.",
        PASSWORD_TOO_SHORT: "The password is too short.",
        PASSWORD_TOO_LONG: "The password is too long.",
        INVALID_TOKEN: "This link has expired. Request a new one.",
        INVALID_CALLBACK_URL:
          "Opening this website after sign-in is not allowed.",
      },
    },
  },
  be: {
    language: "Мова",
    navigation: "Навігацыя",
    sections: { docs: "Дакументацыя", pricing: "Цэны", blog: "Блог" },
    wait: "Пачакайце…",
    fields: {
      name: "Імя",
      email: "Пошта",
      password: "Пароль",
      passwordWithLimit: "Пароль, ад 8 сімвалаў",
      newPassword: "Новы пароль, ад 8 сімвалаў",
    },
    notFound: { title: "Старонка не знойдзена", home: "На галоўную" },
    profile: {
      title: "Акаўнт Plotno",
      avatar: {
        label: "Аватар",
        upload: "Загрузіць малюнак",
        replace: "Замяніць",
        remove: "Прыбраць",
        requirements: "JPG, PNG або WebP, да 10 МБ",
        problems: {
          size: "Файл большы за 10 МБ.",
          type: "Гэта не JPG, PNG або WebP.",
          damaged: "Файл пашкоджаны.",
        },
      },
      language: "Мова",
      languageHint: "Адна для ўсіх прадуктаў Plotno",
      save: "Захаваць",
      saving: "Захоўваем…",
      signOut: "Выйсці",
    },
    account: {
      title: "Акаўнт Plotno",
      general: "Асноўныя налады",
      security: "Бяспека і ўваход",
      email: "Пошта для ўваходу",
      compactPanel: "Звузіць бакавую панэль",
      widePanel: "Разгарнуць бакавую панэль",
    },
    signOutEverywhere: {
      title: "Выхад на ўсіх прыладах",
      note: "Вы выйдзеце тут, на іншых прыладах і ў праграмах для Mac.",
      action: "Выйсці на ўсіх прыладах",
      question: "Выйсці на ўсіх прыладах?",
      consequence: "Потым на кожнай трэба будзе ўвайсці нанова.",
      confirm: "Выйсці",
      cancel: "Скасаваць",
    },
    toast: {
      saved: "Захавана",
      passwordChanged: "Пароль зменены",
      offline: "Няма сувязі. Паспрабуйце яшчэ раз.",
    },
    changePassword: {
      title: "Пароль",
      currentPassword: "Цяперашні пароль",
      note: "Пасля змены вы выйдзеце на іншых прыладах і ў праграмах для Mac.",
      newPassword: "Новы пароль",
      requirement: "Ад 8 сімвалаў",
    },
    signIn: {
      title: "Уваход",
      submit: "Увайсці",
      signUp: "Рэгістрацыя",
      forgotPassword: "Забылі пароль?",
    },
    signUp: {
      title: "Рэгістрацыя",
      submit: "Зарэгістравацца",
      success:
        "Мы адправілі ліст. Адкрыйце спасылку з яго, каб пацвердзіць пошту.",
      signIn: "Ужо ёсць акаўнт? Увайсці",
    },
    forgotPassword: {
      title: "Скіданне пароля",
      submit: "Адправіць спасылку",
      success:
        "Калі такі акаўнт ёсць, мы адправілі на пошту спасылку для скідання пароля.",
      signIn: "Вярнуцца да ўваходу",
    },
    resetPassword: {
      title: "Новы пароль",
      submit: "Захаваць пароль",
      success: "Пароль зменены. Цяпер можна ўвайсці.",
      expired: "Спасылка састарэла.",
      requestLink: "Запытайце новую",
      signIn: "Перайсці да ўваходу",
    },
    consent: {
      pageTitle: "Уваход у праграму",
      title: (app) => `Уваход у ${app}`,
      text: (app, email) =>
        `Праграма ${app} на гэтым камп’ютары атрымае ваша імя і пошту ${email}. Калі вы не пачыналі ўваход, закрыйце старонку.`,
      submit: "Дазволіць",
      unknownTitle: "Праграма не знойдзена",
      unknownText: "Вярніцеся ў праграму і пачніце ўваход зноў.",
    },
    errors: {
      rateLimit: "Занадта шмат спроб. Пачакайце крыху і паспрабуйце зноў.",
      unknown: "Нешта пайшло не так. Паспрабуйце яшчэ раз.",
      codes: {
        EMAIL_REQUIRED: "Увядзіце пошту.",
        PASSWORD_REQUIRED: "Увядзіце пароль.",
        CURRENT_PASSWORD_REQUIRED: "Увядзіце цяперашні пароль.",
        NEW_PASSWORD_REQUIRED: "Увядзіце новы пароль.",
        INVALID_PASSWORD: "Няправільны цяперашні пароль.",
        INVALID_NAME: "Увядзіце імя, да 100 сімвалаў.",
        INVALID_EMAIL_OR_PASSWORD: "Няправільная пошта або пароль.",
        EMAIL_NOT_VERIFIED:
          "Пошта не пацверджана. Мы адправілі новы ліст са спасылкай.",
        INVALID_EMAIL: "Праверце адрас пошты.",
        PASSWORD_TOO_SHORT: "Пароль занадта кароткі.",
        PASSWORD_TOO_LONG: "Пароль занадта доўгі.",
        INVALID_TOKEN: "Спасылка састарэла. Запытайце новую.",
        INVALID_CALLBACK_URL:
          "Пераход на гэты сайт пасля ўваходу не дазволены.",
      },
    },
  },
  ru: {
    language: "Язык",
    navigation: "Навигация",
    sections: { docs: "Документация", pricing: "Цены", blog: "Блог" },
    wait: "Подождите…",
    fields: {
      name: "Имя",
      email: "Почта",
      password: "Пароль",
      passwordWithLimit: "Пароль, от 8 символов",
      newPassword: "Новый пароль, от 8 символов",
    },
    notFound: { title: "Страница не найдена", home: "На главную" },
    profile: {
      title: "Аккаунт Plotno",
      avatar: {
        label: "Аватар",
        upload: "Загрузить картинку",
        replace: "Заменить",
        remove: "Убрать",
        requirements: "JPG, PNG или WebP, до 10 МБ",
        problems: {
          size: "Файл больше 10 МБ.",
          type: "Это не JPG, PNG или WebP.",
          damaged: "Файл повреждён.",
        },
      },
      language: "Язык",
      languageHint: "Один для всех продуктов Plotno",
      save: "Сохранить",
      saving: "Сохраняем…",
      signOut: "Выйти",
    },
    account: {
      title: "Аккаунт Plotno",
      general: "Основные настройки",
      security: "Безопасность и вход",
      email: "Почта для входа",
      compactPanel: "Сузить сайдбар",
      widePanel: "Развернуть сайдбар",
    },
    signOutEverywhere: {
      title: "Выход на всех устройствах",
      note: "Вы выйдете здесь, на других устройствах и в приложениях для Mac.",
      action: "Выйти на всех устройствах",
      question: "Выйти на всех устройствах?",
      consequence: "Потом на каждом нужно будет войти заново.",
      confirm: "Выйти",
      cancel: "Отмена",
    },
    toast: {
      saved: "Сохранено",
      passwordChanged: "Пароль изменён",
      offline: "Нет связи. Попробуйте ещё раз.",
    },
    changePassword: {
      title: "Пароль",
      currentPassword: "Текущий пароль",
      note: "После смены вы выйдете на других устройствах и в приложениях для Mac.",
      newPassword: "Новый пароль",
      requirement: "От 8 символов",
    },
    signIn: {
      title: "Вход",
      submit: "Войти",
      signUp: "Регистрация",
      forgotPassword: "Забыли пароль?",
    },
    signUp: {
      title: "Регистрация",
      submit: "Зарегистрироваться",
      success:
        "Мы отправили письмо. Откройте ссылку из него, чтобы подтвердить почту.",
      signIn: "Уже есть аккаунт? Войти",
    },
    forgotPassword: {
      title: "Сброс пароля",
      submit: "Отправить ссылку",
      success:
        "Если такой аккаунт есть, мы отправили на почту ссылку для сброса пароля.",
      signIn: "Вернуться ко входу",
    },
    resetPassword: {
      title: "Новый пароль",
      submit: "Сохранить пароль",
      success: "Пароль изменён. Теперь можно войти.",
      expired: "Ссылка устарела.",
      requestLink: "Запросите новую",
      signIn: "Перейти ко входу",
    },
    consent: {
      pageTitle: "Вход в приложение",
      title: (app) => `Вход в ${app}`,
      text: (app, email) =>
        `Приложение ${app} на этом компьютере получит ваше имя и почту ${email}. Если вы не начинали вход, закройте страницу.`,
      submit: "Разрешить",
      unknownTitle: "Приложение не найдено",
      unknownText: "Вернитесь в приложение и начните вход заново.",
    },
    errors: {
      rateLimit: "Слишком много попыток. Подождите немного и попробуйте снова.",
      unknown: "Что-то пошло не так. Попробуйте ещё раз.",
      codes: {
        EMAIL_REQUIRED: "Введите почту.",
        PASSWORD_REQUIRED: "Введите пароль.",
        CURRENT_PASSWORD_REQUIRED: "Введите текущий пароль.",
        NEW_PASSWORD_REQUIRED: "Введите новый пароль.",
        INVALID_PASSWORD: "Неверный текущий пароль.",
        INVALID_NAME: "Введите имя, до 100 символов.",
        INVALID_EMAIL_OR_PASSWORD: "Неверная почта или пароль.",
        EMAIL_NOT_VERIFIED:
          "Почта не подтверждена. Мы отправили новое письмо со ссылкой.",
        INVALID_EMAIL: "Проверьте адрес почты.",
        PASSWORD_TOO_SHORT: "Пароль слишком короткий.",
        PASSWORD_TOO_LONG: "Пароль слишком длинный.",
        INVALID_TOKEN: "Ссылка устарела. Запросите новую.",
        INVALID_CALLBACK_URL: "Переход на этот сайт после входа не разрешён.",
      },
    },
  },
};

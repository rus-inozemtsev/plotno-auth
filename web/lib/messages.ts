import type { PictureProblem } from "@/lib/avatar-picture";
import type { Locale } from "@/lib/locales";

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
    save: string;
    saving: string;
    saved: string;
    signOut: string;
  };
  changePassword: {
    title: string;
    currentPassword: string;
    note: string;
    success: string;
    account: string;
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
      language: "Language of the services",
      save: "Save",
      saving: "Saving…",
      saved: "Saved",
      signOut: "Sign out",
    },
    changePassword: {
      title: "Change password",
      currentPassword: "Current password",
      note: "You will be signed out on other devices and in the Mac apps.",
      success: "The password is changed.",
      account: "Back to the account",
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
        INVALID_PASSWORD: "Wrong current password.",
        INVALID_NAME: "Enter a name, up to 100 characters.",
        INVALID_AVATAR: "The file is damaged.",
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
      language: "Мова сэрвісаў",
      save: "Захаваць",
      saving: "Захоўваем…",
      saved: "Захавана",
      signOut: "Выйсці",
    },
    changePassword: {
      title: "Змяніць пароль",
      currentPassword: "Цяперашні пароль",
      note: "Уваход завершыцца на іншых прыладах і ў праграмах для Mac.",
      success: "Пароль зменены.",
      account: "Вярнуцца ў акаўнт",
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
        INVALID_PASSWORD: "Няправільны цяперашні пароль.",
        INVALID_NAME: "Увядзіце імя, да 100 сімвалаў.",
        INVALID_AVATAR: "Файл пашкоджаны.",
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
      language: "Язык сервисов",
      save: "Сохранить",
      saving: "Сохраняем…",
      saved: "Сохранено",
      signOut: "Выйти",
    },
    changePassword: {
      title: "Сменить пароль",
      currentPassword: "Текущий пароль",
      note: "Вход завершится на других устройствах и в приложениях для Mac.",
      success: "Пароль изменён.",
      account: "Вернуться в аккаунт",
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
        INVALID_PASSWORD: "Неверный текущий пароль.",
        INVALID_NAME: "Введите имя, до 100 символов.",
        INVALID_AVATAR: "Файл повреждён.",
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

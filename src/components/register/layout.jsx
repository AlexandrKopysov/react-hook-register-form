import { Input } from "../input"
import { useForm } from 'react-hook-form';

const sendFormData = (formData) => {
    console.log(formData);
};

export const FormLayout = () => {
	const wrapperStyle = {
		width: "420px",
		color: "#fff",
		padding: "30px 40px",
		border: "2px solid rgba(255, 255, 255, .2)",
		borderRadius: "10px",
		backdropFilter: "blur(20px)"
	}

	const h1Style = {
		fontSize: "36px",
		textAlign: "center",
	}

	const btnStyle = {
		width: "100%",
		height: "45px",
		background: "#fff",
		border: "none",
		outline: "none",
		borderRadius: "40px",
		cursor: "pointer",
		boxShadow: "0 0 10px rgba(0, 0, 0, .1)",
		fontSize: "16px",
		color: "#333",
		fontWeight: "600"
	}

	const {
        register,
        handleSubmit,
        formState: { errors, isValid, isDirty },
		getValues
    } = useForm({
        defaultValues: {
            email: '',
			password: '',
			retryPassword: ''
        },
    });

	const emailProps = {
		pattern: {
			value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
			message: 'Неверный формат email',
		},
	};

	const passwordProps = {
		minLength: { value: 3, message: 'Поле должно быть не меньше 3 символов' },
		maxLength: { value: 20, message: 'Поле должно быть не больше 20 символов' },
	};

	const retryPasswordProps = {
		validate: (value) => {
			const { password } = getValues();
			return value === password || 'Пароли не совпадают';
		},
	};

	const isFormReady = isValid && isDirty;

	return <div style={wrapperStyle}>
		<form onSubmit={handleSubmit(sendFormData)}>
			<h1 style={h1Style}>Регистрация</h1>
			<Input
				name={"email"}
				iconName={"bx-user"}
				placeholder={"Email"}
				inputProps={register('email', emailProps)}
				error={errors.email?.message}
			/>
			<Input
				name={"password"}
				type={"password"}
				iconName={"bx-lock"}
				placeholder={"Пароль"}
				inputProps={register('password', passwordProps)}
				error={errors.password?.message}
			/>
			<Input
				name={"retryPassword"}
				type={"password"}
				iconName={"bx-lock"}
				placeholder={"Повторить пароль"}
				inputProps={register('retryPassword', retryPasswordProps)}
				error={errors.retryPassword?.message}
			/>
			<button
				type="submit"
				style={btnStyle}
				disabled={!isFormReady}
			>Зарегистрироваться</button>
		</form>
	</div>
}

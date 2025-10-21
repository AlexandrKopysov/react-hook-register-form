import PropTypes from "prop-types"

export const Input = ({ name, placeholder, type = "text", iconName, error = "", inputProps }) => {

	const inputBoxStyle = {
		position: "relative",
		width: "100%",
		height: "50px",
		margin: "30px 0"
	}

	const inputStyle = {
		width: "100%",
		height: "100%",
		background: "transparent",
		outline: "none",
		border: "2px solid rgba(255,255,255,.2)",
		borderRadius: "40px",
		fontSize: "16px",
		color: "#fff",
		padding: "20px 45px 20px 20px"
	}

	const iconStyle = {
		position: "absolute",
		right: "20px",
		top: "50%",
		transform: "translateY(-50%)",
		fontSize: "20px"

	}

	const errorStyle = {
		marginLeft: "18px",
		fontSize: "14px",
		color: "#ff5252"
	}

	return <div style={inputBoxStyle}>
		<input
			name={name}
			type={type}
			style={inputStyle}
			placeholder={placeholder}
			{...inputProps}

		/>
		<i style={iconStyle} className={`bx ${iconName}`}></i>
		<span style={errorStyle}>{error}</span>
		<style>{`
			input::placeholder {
				color: #fff;
			}
		`}</style>
	</div>
}

Input.PropTypes = {
	name: PropTypes.string,
	placeholder: PropTypes.string,
	type: PropTypes.string,
	iconName: PropTypes.string,
	value: PropTypes.string,
	inputProps: PropTypes.object
}

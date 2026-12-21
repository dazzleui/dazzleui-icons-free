const {createElement}=require("react");
const {LinearMedicalHealthEyeSlash}=require("../icons/LinearMedicalHealthEyeSlash.cjs");
const styles={linear:LinearMedicalHealthEyeSlash};
function EyeSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EyeSlash=EyeSlash;

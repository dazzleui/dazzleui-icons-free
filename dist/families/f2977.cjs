const {createElement}=require("react");
const {LinearMedicalHealthEyeSlashAlt}=require("../icons/LinearMedicalHealthEyeSlashAlt.cjs");
const styles={linear:LinearMedicalHealthEyeSlashAlt};
function EyeSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EyeSlashAlt=EyeSlashAlt;

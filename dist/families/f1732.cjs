const {createElement}=require("react");
const {LinearAlertRotateExclamation}=require("../icons/LinearAlertRotateExclamation.cjs");
const styles={linear:LinearAlertRotateExclamation};
function RotateExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RotateExclamation=RotateExclamation;

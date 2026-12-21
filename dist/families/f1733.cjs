const {createElement}=require("react");
const {LinearAlertSealExclamation}=require("../icons/LinearAlertSealExclamation.cjs");
const styles={linear:LinearAlertSealExclamation};
function SealExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SealExclamation=SealExclamation;

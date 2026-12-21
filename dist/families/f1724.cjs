const {createElement}=require("react");
const {LinearAlertExclamation}=require("../icons/LinearAlertExclamation.cjs");
const styles={linear:LinearAlertExclamation};
function Exclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Exclamation=Exclamation;

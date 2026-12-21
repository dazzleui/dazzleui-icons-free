const {createElement}=require("react");
const {LinearAlertCircleExclamation}=require("../icons/LinearAlertCircleExclamation.cjs");
const styles={linear:LinearAlertCircleExclamation};
function CircleExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleExclamation=CircleExclamation;

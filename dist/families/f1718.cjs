const {createElement}=require("react");
const {LinearAlertCircleExclamationCheck}=require("../icons/LinearAlertCircleExclamationCheck.cjs");
const styles={linear:LinearAlertCircleExclamationCheck};
function CircleExclamationCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleExclamationCheck=CircleExclamationCheck;

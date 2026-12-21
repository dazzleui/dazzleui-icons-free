const {createElement}=require("react");
const {LinearAlertSquareExclamation}=require("../icons/LinearAlertSquareExclamation.cjs");
const styles={linear:LinearAlertSquareExclamation};
function SquareExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareExclamation=SquareExclamation;

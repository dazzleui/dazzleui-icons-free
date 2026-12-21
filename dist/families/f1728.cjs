const {createElement}=require("react");
const {LinearAlertOctagonExclamation}=require("../icons/LinearAlertOctagonExclamation.cjs");
const styles={linear:LinearAlertOctagonExclamation};
function OctagonExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.OctagonExclamation=OctagonExclamation;

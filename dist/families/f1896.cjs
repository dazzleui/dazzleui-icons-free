const {createElement}=require("react");
const {LinearAutomotiveBrakeWarning}=require("../icons/LinearAutomotiveBrakeWarning.cjs");
const styles={linear:LinearAutomotiveBrakeWarning};
function BrakeWarning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BrakeWarning=BrakeWarning;

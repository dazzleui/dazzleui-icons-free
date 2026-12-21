const {createElement}=require("react");
const {LinearBusinessPresentationChartArrow}=require("../icons/LinearBusinessPresentationChartArrow.cjs");
const styles={linear:LinearBusinessPresentationChartArrow};
function PresentationChartArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PresentationChartArrow=PresentationChartArrow;

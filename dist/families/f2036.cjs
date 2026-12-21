const {createElement}=require("react");
const {LinearBusinessPresentationChart}=require("../icons/LinearBusinessPresentationChart.cjs");
const styles={linear:LinearBusinessPresentationChart};
function PresentationChart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PresentationChart=PresentationChart;

const {createElement}=require("react");
const {LinearChartsBarsProgress}=require("../icons/LinearChartsBarsProgress.cjs");
const styles={linear:LinearChartsBarsProgress};
function BarsProgress({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BarsProgress=BarsProgress;

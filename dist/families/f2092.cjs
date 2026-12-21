const {createElement}=require("react");
const {LinearChartsChartLineUp}=require("../icons/LinearChartsChartLineUp.cjs");
const styles={linear:LinearChartsChartLineUp};
function ChartLineUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartLineUp=ChartLineUp;

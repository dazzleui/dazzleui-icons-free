const {createElement}=require("react");
const {LinearChartsChartWaterfall}=require("../icons/LinearChartsChartWaterfall.cjs");
const styles={linear:LinearChartsChartWaterfall};
function ChartWaterfall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartWaterfall=ChartWaterfall;

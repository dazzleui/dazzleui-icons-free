const {createElement}=require("react");
const {LinearChartsChartScatter}=require("../icons/LinearChartsChartScatter.cjs");
const styles={linear:LinearChartsChartScatter};
function ChartScatter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartScatter=ChartScatter;

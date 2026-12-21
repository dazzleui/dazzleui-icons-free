const {createElement}=require("react");
const {LinearChartsChartRadar}=require("../icons/LinearChartsChartRadar.cjs");
const styles={linear:LinearChartsChartRadar};
function ChartRadar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartRadar=ChartRadar;

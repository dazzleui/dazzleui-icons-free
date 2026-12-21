const {createElement}=require("react");
const {LinearChartsChartGantt}=require("../icons/LinearChartsChartGantt.cjs");
const styles={linear:LinearChartsChartGantt};
function ChartGantt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartGantt=ChartGantt;

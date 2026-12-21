const {createElement}=require("react");
const {LinearChartsChartTreeMap}=require("../icons/LinearChartsChartTreeMap.cjs");
const styles={linear:LinearChartsChartTreeMap};
function ChartTreeMap({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartTreeMap=ChartTreeMap;

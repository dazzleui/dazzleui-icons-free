const {createElement}=require("react");
const {LinearChartsChartNetwork}=require("../icons/LinearChartsChartNetwork.cjs");
const styles={linear:LinearChartsChartNetwork};
function ChartNetwork({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartNetwork=ChartNetwork;

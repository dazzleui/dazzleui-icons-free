const {createElement}=require("react");
const {LinearChartsChartScatterBubble}=require("../icons/LinearChartsChartScatterBubble.cjs");
const styles={linear:LinearChartsChartScatterBubble};
function ChartScatterBubble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartScatterBubble=ChartScatterBubble;

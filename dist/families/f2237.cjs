const {createElement}=require("react");
const {LinearCommunicationMessageSquareChartLines}=require("../icons/LinearCommunicationMessageSquareChartLines.cjs");
const styles={linear:LinearCommunicationMessageSquareChartLines};
function MessageSquareChartLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareChartLines=MessageSquareChartLines;

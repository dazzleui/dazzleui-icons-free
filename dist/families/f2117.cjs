const {createElement}=require("react");
const {LinearChartsDiagramVenn}=require("../icons/LinearChartsDiagramVenn.cjs");
const styles={linear:LinearChartsDiagramVenn};
function DiagramVenn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramVenn=DiagramVenn;

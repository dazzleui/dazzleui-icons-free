const {createElement}=require("react");
const {LinearChartsDiagramLeanCanvas}=require("../icons/LinearChartsDiagramLeanCanvas.cjs");
const styles={linear:LinearChartsDiagramLeanCanvas};
function DiagramLeanCanvas({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramLeanCanvas=DiagramLeanCanvas;

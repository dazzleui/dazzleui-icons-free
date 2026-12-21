const {createElement}=require("react");
const {LinearChartsDiagramPredecessor}=require("../icons/LinearChartsDiagramPredecessor.cjs");
const styles={linear:LinearChartsDiagramPredecessor};
function DiagramPredecessor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramPredecessor=DiagramPredecessor;

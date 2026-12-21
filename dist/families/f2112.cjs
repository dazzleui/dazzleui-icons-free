const {createElement}=require("react");
const {LinearChartsDiagramPrevious}=require("../icons/LinearChartsDiagramPrevious.cjs");
const styles={linear:LinearChartsDiagramPrevious};
function DiagramPrevious({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramPrevious=DiagramPrevious;

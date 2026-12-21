const {createElement}=require("react");
const {LinearChartsDiagramCells}=require("../icons/LinearChartsDiagramCells.cjs");
const styles={linear:LinearChartsDiagramCells};
function DiagramCells({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramCells=DiagramCells;

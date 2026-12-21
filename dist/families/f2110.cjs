const {createElement}=require("react");
const {LinearChartsDiagramNext}=require("../icons/LinearChartsDiagramNext.cjs");
const styles={linear:LinearChartsDiagramNext};
function DiagramNext({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramNext=DiagramNext;

const {createElement}=require("react");
const {LinearChartsDiagramSuccessor}=require("../icons/LinearChartsDiagramSuccessor.cjs");
const styles={linear:LinearChartsDiagramSuccessor};
function DiagramSuccessor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramSuccessor=DiagramSuccessor;

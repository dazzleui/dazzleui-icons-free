const {createElement}=require("react");
const {LinearChartsDiagramNested}=require("../icons/LinearChartsDiagramNested.cjs");
const styles={linear:LinearChartsDiagramNested};
function DiagramNested({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiagramNested=DiagramNested;

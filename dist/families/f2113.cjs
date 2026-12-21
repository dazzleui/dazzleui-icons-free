const {createElement}=require("react");
const {LinearChartsDiagramProject}=require("../icons/LinearChartsDiagramProject.cjs");
const styles={linear:LinearChartsDiagramProject};
function ChartsDiagramProject({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChartsDiagramProject=ChartsDiagramProject;

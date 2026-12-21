const {createElement}=require("react");
const {LinearCodingDiagramProject}=require("../icons/LinearCodingDiagramProject.cjs");
const styles={linear:LinearCodingDiagramProject};
function CodingDiagramProject({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CodingDiagramProject=CodingDiagramProject;

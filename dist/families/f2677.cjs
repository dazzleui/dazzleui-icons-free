const {createElement}=require("react");
const {LinearFilesFileGraph}=require("../icons/LinearFilesFileGraph.cjs");
const styles={linear:LinearFilesFileGraph};
function FileGraph({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileGraph=FileGraph;

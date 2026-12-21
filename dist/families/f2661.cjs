const {createElement}=require("react");
const {LinearFilesFileBlock}=require("../icons/LinearFilesFileBlock.cjs");
const styles={linear:LinearFilesFileBlock};
function FileBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileBlock=FileBlock;

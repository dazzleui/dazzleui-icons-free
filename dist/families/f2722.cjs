const {createElement}=require("react");
const {LinearFilesFolderBlock}=require("../icons/LinearFilesFolderBlock.cjs");
const styles={linear:LinearFilesFolderBlock};
function FolderBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderBlock=FolderBlock;

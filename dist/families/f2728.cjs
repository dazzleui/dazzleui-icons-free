const {createElement}=require("react");
const {LinearFilesFolderLock}=require("../icons/LinearFilesFolderLock.cjs");
const styles={linear:LinearFilesFolderLock};
function FolderLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderLock=FolderLock;

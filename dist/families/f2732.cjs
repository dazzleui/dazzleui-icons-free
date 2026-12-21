const {createElement}=require("react");
const {LinearFilesFolderSearch}=require("../icons/LinearFilesFolderSearch.cjs");
const styles={linear:LinearFilesFolderSearch};
function FolderSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderSearch=FolderSearch;

const {createElement}=require("react");
const {LinearFilesFileSearch}=require("../icons/LinearFilesFileSearch.cjs");
const styles={linear:LinearFilesFileSearch};
function FileSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileSearch=FileSearch;

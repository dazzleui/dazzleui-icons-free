const {createElement}=require("react");
const {LinearFilesFileChartColumn}=require("../icons/LinearFilesFileChartColumn.cjs");
const styles={linear:LinearFilesFileChartColumn};
function FileChartColumn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileChartColumn=FileChartColumn;

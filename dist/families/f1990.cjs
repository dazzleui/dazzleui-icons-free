const {createElement}=require("react");
const {LinearBuildingsTentArrowDownToLine}=require("../icons/LinearBuildingsTentArrowDownToLine.cjs");
const styles={linear:LinearBuildingsTentArrowDownToLine};
function TentArrowDownToLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TentArrowDownToLine=TentArrowDownToLine;

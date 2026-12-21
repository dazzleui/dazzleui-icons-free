const {createElement}=require("react");
const {LinearEditingGrid}=require("../icons/LinearEditingGrid.cjs");
const styles={linear:LinearEditingGrid};
function Grid({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Grid=Grid;

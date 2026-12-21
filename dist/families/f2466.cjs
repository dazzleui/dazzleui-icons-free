const {createElement}=require("react");
const {LinearEditingGridHorizontal}=require("../icons/LinearEditingGridHorizontal.cjs");
const styles={linear:LinearEditingGridHorizontal};
function GridHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GridHorizontal=GridHorizontal;

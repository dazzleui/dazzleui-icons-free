const {createElement}=require("react");
const {LinearEditingSquarePen}=require("../icons/LinearEditingSquarePen.cjs");
const styles={linear:LinearEditingSquarePen};
function SquarePen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquarePen=SquarePen;

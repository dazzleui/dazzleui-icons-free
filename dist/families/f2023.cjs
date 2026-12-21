const {createElement}=require("react");
const {LinearBusinessMemoPencil}=require("../icons/LinearBusinessMemoPencil.cjs");
const styles={linear:LinearBusinessMemoPencil};
function MemoPencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MemoPencil=MemoPencil;

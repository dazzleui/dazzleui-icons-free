const {createElement}=require("react");
const {LinearArrowsArrowDownToSquare}=require("../icons/LinearArrowsArrowDownToSquare.cjs");
const styles={linear:LinearArrowsArrowDownToSquare};
function ArrowDownToSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownToSquare=ArrowDownToSquare;

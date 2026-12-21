const {createElement}=require("react");
const {LinearArrowsArrowUpRightFromSquare}=require("../icons/LinearArrowsArrowUpRightFromSquare.cjs");
const styles={linear:LinearArrowsArrowUpRightFromSquare};
function ArrowUpRightFromSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpRightFromSquare=ArrowUpRightFromSquare;

const {createElement}=require("react");
const {LinearArrowsArrowUpFromSquare}=require("../icons/LinearArrowsArrowUpFromSquare.cjs");
const styles={linear:LinearArrowsArrowUpFromSquare};
function ArrowUpFromSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUpFromSquare=ArrowUpFromSquare;

const {createElement}=require("react");
const {LinearArrowsArrowNarrowDown}=require("../icons/LinearArrowsArrowNarrowDown.cjs");
const styles={linear:LinearArrowsArrowNarrowDown};
function ArrowNarrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowDown=ArrowNarrowDown;

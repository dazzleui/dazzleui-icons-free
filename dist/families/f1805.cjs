const {createElement}=require("react");
const {LinearArrowsArrowUp19}=require("../icons/LinearArrowsArrowUp19.cjs");
const styles={linear:LinearArrowsArrowUp19};
function ArrowUp19({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUp19=ArrowUp19;

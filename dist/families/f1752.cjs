const {createElement}=require("react");
const {LinearArrowsArrowDown19}=require("../icons/LinearArrowsArrowDown19.cjs");
const styles={linear:LinearArrowsArrowDown19};
function ArrowDown19({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDown19=ArrowDown19;

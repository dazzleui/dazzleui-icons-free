const {createElement}=require("react");
const {LinearEcommerceTrophy}=require("../icons/LinearEcommerceTrophy.cjs");
const styles={linear:LinearEcommerceTrophy};
function Trophy({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Trophy=Trophy;

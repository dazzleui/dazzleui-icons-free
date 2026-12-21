const {createElement}=require("react");
const {LinearEnergySun}=require("../icons/LinearEnergySun.cjs");
const styles={linear:LinearEnergySun};
function Sun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sun=Sun;

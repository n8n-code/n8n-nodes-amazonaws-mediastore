import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Container",
					"value": "Create Container",
					"action": "Create Container",
					"description": "Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.CreateContainer"
						}
					}
				},
				{
					"name": "Delete Container",
					"value": "Delete Container",
					"action": "Delete Container",
					"description": "Deletes the specified container. Before you make a <code>DeleteContainer</code> request, delete any objects in the container or in any folders in the container. You can delete only empty containers. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.DeleteContainer"
						}
					}
				},
				{
					"name": "Delete Container Policy",
					"value": "Delete Container Policy",
					"action": "Delete Container Policy",
					"description": "Deletes the access policy that is associated with the specified container.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy"
						}
					}
				},
				{
					"name": "Delete CORS Policy",
					"value": "Delete CORS Policy",
					"action": "Delete CORS Policy",
					"description": "<p>Deletes the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:DeleteCorsPolicy</code> action. The container owner has this permission by default and can grant this permission to others.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy"
						}
					}
				},
				{
					"name": "Delete Lifecycle Policy",
					"value": "Delete Lifecycle Policy",
					"action": "Delete Lifecycle Policy",
					"description": "Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy"
						}
					}
				},
				{
					"name": "Delete Metric Policy",
					"value": "Delete Metric Policy",
					"action": "Delete Metric Policy",
					"description": "Deletes the metric policy that is associated with the specified container. If there is no metric policy associated with the container, MediaStore doesn't send metrics to CloudWatch.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy"
						}
					}
				},
				{
					"name": "Describe Container",
					"value": "Describe Container",
					"action": "Describe Container",
					"description": "Retrieves the properties of the requested container. This request is commonly used to retrieve the endpoint of a container. An endpoint is a value assigned by the service when a new container is created. A container's endpoint does not change after it has been assigned. The <code>DescribeContainer</code> request returns a single <code>Container</code> object based on <code>ContainerName</code>. To return all <code>Container</code> objects that are associated with a specified AWS account, use <a>ListContainers</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.DescribeContainer"
						}
					}
				},
				{
					"name": "Get Container Policy",
					"value": "Get Container Policy",
					"action": "Get Container Policy",
					"description": "Retrieves the access policy for the specified container. For information about the data that is included in an access policy, see the <a href=\"https://aws.amazon.com/documentation/iam/\">AWS Identity and Access Management User Guide</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy"
						}
					}
				},
				{
					"name": "Get CORS Policy",
					"value": "Get CORS Policy",
					"action": "Get CORS Policy",
					"description": "<p>Returns the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:GetCorsPolicy</code> action. By default, the container owner has this permission and can grant it to others.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.GetCorsPolicy"
						}
					}
				},
				{
					"name": "Get Lifecycle Policy",
					"value": "Get Lifecycle Policy",
					"action": "Get Lifecycle Policy",
					"description": "Retrieves the object lifecycle policy that is assigned to a container.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy"
						}
					}
				},
				{
					"name": "Get Metric Policy",
					"value": "Get Metric Policy",
					"action": "Get Metric Policy",
					"description": "Returns the metric policy for the specified container. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy"
						}
					}
				},
				{
					"name": "List Containers",
					"value": "List Containers",
					"action": "List Containers",
					"description": "<p>Lists the properties of all containers in AWS Elemental MediaStore. </p> <p>You can query to receive all the containers in one response. Or you can include the <code>MaxResults</code> parameter to receive a limited number of containers in each response. In this case, the response includes a token. To get the next set of containers, send the command again, this time with the <code>NextToken</code> parameter (with the returned token as its value). The next set of responses appears, with a token if there are still more containers to receive. </p> <p>See also <a>DescribeContainer</a>, which gets the properties of one container. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.ListContainers"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Returns a list of the tags assigned to the specified container. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.ListTagsForResource"
						}
					}
				},
				{
					"name": "Put Container Policy",
					"value": "Put Container Policy",
					"action": "Put Container Policy",
					"description": "<p>Creates an access policy for the specified container to restrict the users and clients that can access it. For information about the data that is included in an access policy, see the <a href=\"https://aws.amazon.com/documentation/iam/\">AWS Identity and Access Management User Guide</a>.</p> <p>For this release of the REST API, you can create only one policy for a container. If you enter <code>PutContainerPolicy</code> twice, the second command modifies the existing policy. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.PutContainerPolicy"
						}
					}
				},
				{
					"name": "Put CORS Policy",
					"value": "Put CORS Policy",
					"action": "Put CORS Policy",
					"description": "<p>Sets the cross-origin resource sharing (CORS) configuration on a container so that the container can service cross-origin requests. For example, you might want to enable a request whose origin is http://www.example.com to access your AWS Elemental MediaStore container at my.example.container.com by using the browser's XMLHttpRequest capability.</p> <p>To enable CORS on a container, you attach a CORS policy to the container. In the CORS policy, you configure rules that identify origins and the HTTP methods that can be executed on your container. The policy can contain up to 398,000 characters. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.</p> <p>To learn more about CORS, see <a href=\"https://docs.aws.amazon.com/mediastore/latest/ug/cors-policy.html\">Cross-Origin Resource Sharing (CORS) in AWS Elemental MediaStore</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.PutCorsPolicy"
						}
					}
				},
				{
					"name": "Put Lifecycle Policy",
					"value": "Put Lifecycle Policy",
					"action": "Put Lifecycle Policy",
					"description": "<p>Writes an object lifecycle policy to a container. If the container already has an object lifecycle policy, the service replaces the existing policy with the new policy. It takes up to 20 minutes for the change to take effect.</p> <p>For information about how to construct an object lifecycle policy, see <a href=\"https://docs.aws.amazon.com/mediastore/latest/ug/policies-object-lifecycle-components.html\">Components of an Object Lifecycle Policy</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy"
						}
					}
				},
				{
					"name": "Put Metric Policy",
					"value": "Put Metric Policy",
					"action": "Put Metric Policy",
					"description": "The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy"
						}
					}
				},
				{
					"name": "Start Access Logging",
					"value": "Start Access Logging",
					"action": "Start Access Logging",
					"description": "Starts access logging on the specified container. When you enable access logging on a container, MediaStore delivers access logs for objects stored in that container to Amazon CloudWatch Logs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.StartAccessLogging"
						}
					}
				},
				{
					"name": "Stop Access Logging",
					"value": "Stop Access Logging",
					"action": "Stop Access Logging",
					"description": "Stops access logging on the specified container. When you stop access logging on a container, MediaStore stops sending access logs to Amazon CloudWatch Logs. These access logs are not saved and are not retrievable.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.StopAccessLogging"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds tags to the specified AWS Elemental MediaStore container. Tags are key:value pairs that you can associate with AWS resources. For example, the tag key might be \"customer\" and the tag value might be \"companyA.\" You can specify one or more tags to add to each container. You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href=\"https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html\">Tagging Resources in MediaStore</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from the specified container. You can specify one or more tags to remove. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=MediaStore_20170901.UntagResource"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.CreateContainer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.CreateContainer",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Create Container",
					"value": "MediaStore_20170901.CreateContainer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name for the container. The name must be from 1 to 255 characters. Container names must be unique to your AWS account within a specific region. As an example, you could create a container named <code>movies</code> in every region, as long as you don’t have an existing container with that name.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "An array of key:value pairs that you define. These values can be anything that you want. Typically, the tag key represents a category (such as \"environment\") and the tag value represents a specific value within that category (such as \"test,\" \"development,\" or \"production\"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href=\"https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html\">Tagging Resources in MediaStore</a>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.DeleteContainer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.DeleteContainer",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Delete Container",
					"value": "MediaStore_20170901.DeleteContainer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container to delete. ",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.DeleteContainerPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Delete Container Policy",
					"value": "MediaStore_20170901.DeleteContainerPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that holds the policy.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.DeleteCorsPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Delete CORS Policy",
					"value": "MediaStore_20170901.DeleteCorsPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete CORS Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container to remove the policy from.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.DeleteLifecyclePolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Delete Lifecycle Policy",
					"value": "MediaStore_20170901.DeleteLifecyclePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lifecycle Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that holds the object lifecycle policy.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.DeleteMetricPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Delete Metric Policy",
					"value": "MediaStore_20170901.DeleteMetricPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Metric Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that is associated with the metric policy that you want to delete.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.DescribeContainer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Container"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.DescribeContainer",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Describe Container",
					"value": "MediaStore_20170901.DescribeContainer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Container"
					]
				}
			}
		},
		{
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container to query.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Container"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Container"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.GetContainerPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.GetContainerPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Get Container Policy",
					"value": "MediaStore_20170901.GetContainerPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container. ",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.GetCorsPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.GetCorsPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Get CORS Policy",
					"value": "MediaStore_20170901.GetCorsPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CORS Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that the policy is assigned to.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.GetLifecyclePolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Get Lifecycle Policy",
					"value": "MediaStore_20170901.GetLifecyclePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lifecycle Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that the object lifecycle policy is assigned to.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.GetMetricPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.GetMetricPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Get Metric Policy",
					"value": "MediaStore_20170901.GetMetricPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that is associated with the metric policy.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.ListContainers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Containers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Containers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Containers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.ListContainers",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 List Containers",
					"value": "MediaStore_20170901.ListContainers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Containers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Only if you used <code>MaxResults</code> in the first command, enter the token (which was included in the previous response) to obtain the next set of containers. This token is included in a response only if there actually are more containers to list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Containers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "Enter the maximum number of containers in the response. Use from 1 to 255 characters. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Containers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Containers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 List Tags For Resource",
					"value": "MediaStore_20170901.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the container.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.PutContainerPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Container Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.PutContainerPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Put Container Policy",
					"value": "MediaStore_20170901.PutContainerPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Container Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Container Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy",
			"name": "Policy",
			"type": "string",
			"default": "",
			"description": "<p>The contents of the policy, which includes the following: </p> <ul> <li> <p>One <code>Version</code> tag</p> </li> <li> <p>One <code>Statement</code> tag that contains the standard tags for the policy.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Container Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Container Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.PutCorsPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.PutCorsPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Put CORS Policy",
					"value": "MediaStore_20170901.PutCorsPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put CORS Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that you want to assign the CORS policy to.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put CORS Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "CORS Policy",
			"name": "CorsPolicy",
			"type": "json",
			"default": "[\n  {\n    \"AllowedOrigins\": [\n      null\n    ],\n    \"AllowedMethods\": {},\n    \"AllowedHeaders\": {},\n    \"MaxAgeSeconds\": {},\n    \"ExposeHeaders\": {}\n  }\n]",
			"description": "The CORS policy to apply to the container. ",
			"routing": {
				"send": {
					"property": "CorsPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put CORS Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.PutLifecyclePolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Put Lifecycle Policy",
					"value": "MediaStore_20170901.PutLifecyclePolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lifecycle Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that you want to assign the object lifecycle policy to.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lifecycle Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lifecycle Policy",
			"name": "LifecyclePolicy",
			"type": "string",
			"default": "",
			"description": "The object lifecycle policy to apply to the container.",
			"routing": {
				"send": {
					"property": "LifecyclePolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lifecycle Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.PutMetricPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.PutMetricPolicy",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Put Metric Policy",
					"value": "MediaStore_20170901.PutMetricPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Metric Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that you want to add the metric policy to.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Metric Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Policy",
			"name": "MetricPolicy",
			"type": "json",
			"default": "{\n  \"MetricPolicyRules\": {}\n}",
			"description": "<p>The metric policy that you want to associate with the container. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include up to five rules to define groups of objects that you want MediaStore to send object-level metrics for. If you include rules in the policy, construct each rule with both of the following:</p> <ul> <li> <p>An object group that defines which objects to include in the group. The definition can be a path or a file name, but it can't have more than 900 characters. Valid characters are: a-z, A-Z, 0-9, _ (underscore), = (equal), : (colon), . (period), - (hyphen), ~ (tilde), / (forward slash), and * (asterisk). Wildcards (*) are acceptable.</p> </li> <li> <p>An object group name that allows you to refer to the object group. The name can't have more than 30 characters. Valid characters are: a-z, A-Z, 0-9, and _ (underscore).</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "MetricPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Metric Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.StartAccessLogging",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Access Logging"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.StartAccessLogging",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Start Access Logging",
					"value": "MediaStore_20170901.StartAccessLogging"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Access Logging"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that you want to start access logging on.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Access Logging"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Access Logging"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.StopAccessLogging",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Access Logging"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.StopAccessLogging",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Stop Access Logging",
					"value": "MediaStore_20170901.StopAccessLogging"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Access Logging"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "ContainerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that you want to stop access logging on.",
			"routing": {
				"send": {
					"property": "ContainerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Access Logging"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Access Logging"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Tag Resource",
					"value": "MediaStore_20170901.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the container. ",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "An array of key:value pairs that you want to add to the container. You need to specify only the tags that you want to add or update. For example, suppose a container already has two tags (customer:CompanyA and priority:High). You want to change the priority tag and also add a third tag (type:Contract). For TagResource, you specify the following tags: priority:Medium, type:Contract. The result is that your container has three tags: customer:CompanyA, priority:Medium, and type:Contract.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=MediaStore_20170901.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "MediaStore_20170901.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Media Store 20170901 Untag Resource",
					"value": "MediaStore_20170901.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource",
			"name": "Resource",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the container.",
			"routing": {
				"send": {
					"property": "Resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A comma-separated list of keys for tags that you want to remove from the container. For example, if your container has two tags (customer:CompanyA and priority:High) and you want to remove one of the tags (priority:High), you specify the key for the tag that you want to remove (priority).",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];

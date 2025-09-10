from flask import Blueprint, request, jsonify
from models import db, Task, Comment

comments_bp = Blueprint('comments', __name__)

@comments_bp.route('', methods=['GET'])
def get_comments():
    """Get all comments with optional task filtering"""
    task_id = request.args.get('task_id', type=int)
    
    query = Comment.query
    if task_id:
        # Verify task exists
        task = Task.query.get_or_404(task_id)
        query = query.filter_by(task_id=task_id)
    
    comments = query.order_by(Comment.created_at.desc()).all()
    return jsonify([comment.to_dict() for comment in comments])

@comments_bp.route('/<int:comment_id>', methods=['GET'])
def get_comment(comment_id):
    """Get a specific comment"""
    comment = Comment.query.get_or_404(comment_id)
    return jsonify(comment.to_dict())

@comments_bp.route('', methods=['POST'])
def create_comment():
    """Create a new comment for a task"""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    # Validate required fields
    required_fields = ['content', 'author', 'task_id']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400
    
    # Verify task exists
    task = Task.query.get(data['task_id'])
    if not task:
        return jsonify({'error': 'Task not found'}), 404
    
    # Validate content length
    if len(data['content'].strip()) == 0:
        return jsonify({'error': 'Content cannot be empty'}), 400
    
    comment = Comment(
        content=data['content'].strip(),
        author=data['author'].strip(),
        task_id=data['task_id']
    )
    
    db.session.add(comment)
    db.session.commit()
    
    return jsonify(comment.to_dict()), 201

@comments_bp.route('/<int:comment_id>', methods=['PUT'])
def update_comment(comment_id):
    """Update an existing comment"""
    comment = Comment.query.get_or_404(comment_id)
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    # Update allowed fields
    if 'content' in data:
        if len(data['content'].strip()) == 0:
            return jsonify({'error': 'Content cannot be empty'}), 400
        comment.content = data['content'].strip()
    
    if 'author' in data:
        if len(data['author'].strip()) == 0:
            return jsonify({'error': 'Author cannot be empty'}), 400
        comment.author = data['author'].strip()
    
    db.session.commit()
    return jsonify(comment.to_dict())

@comments_bp.route('/<int:comment_id>', methods=['DELETE'])
def delete_comment(comment_id):
    """Delete a comment"""
    comment = Comment.query.get_or_404(comment_id)
    db.session.delete(comment)
    db.session.commit()
    
    return jsonify({'message': 'Comment deleted successfully'}), 204

# Additional convenience endpoints for task-specific comment operations
@comments_bp.route('/task/<int:task_id>', methods=['GET'])
def get_task_comments(task_id):
    """Get all comments for a specific task"""
    task = Task.query.get_or_404(task_id)
    comments = Comment.query.filter_by(task_id=task_id).order_by(Comment.created_at.asc()).all()
    return jsonify([comment.to_dict() for comment in comments])

@comments_bp.route('/task/<int:task_id>', methods=['POST'])
def create_task_comment(task_id):
    """Create a new comment for a specific task (convenience endpoint)"""
    task = Task.query.get_or_404(task_id)
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    # Validate required fields
    required_fields = ['content', 'author']
    for field in required_fields:
        if not data.get(field):
            return jsonify({'error': f'{field} is required'}), 400
    
    # Validate content length
    if len(data['content'].strip()) == 0:
        return jsonify({'error': 'Content cannot be empty'}), 400
    
    comment = Comment(
        content=data['content'].strip(),
        author=data['author'].strip(),
        task_id=task_id
    )
    
    db.session.add(comment)
    db.session.commit()
    
    return jsonify(comment.to_dict()), 201

